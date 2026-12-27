import { isStepCount, streamText, type LanguageModel } from "ai";
import { z } from "zod";
import { allow, MAX_ANSWER_IN_HISTORY, MAX_HISTORY, MAX_OUTPUT_TOKENS, MAX_QUESTION } from "./limits";
import { systemPrompt } from "./prompt";
import { cardOf, tools } from "./tools";

const Body = z.object({
  messages: z
    .array(
      z.discriminatedUnion("role", [
        z.object({ role: z.literal("user"), content: z.string().trim().min(1).max(MAX_QUESTION) }),
        z.object({ role: z.literal("assistant"), content: z.string().min(1).max(MAX_ANSWER_IN_HISTORY) }),
      ]),
    )
    .min(1)
    .max(MAX_HISTORY),
});

const fail = (status: number, error: string) => Response.json({ error }, { status });

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  return Boolean(origin && host && URL.canParse(origin) && new URL(origin).host === host);
}

// Replies with one JSON object per line: {card}, {text} or {error}.
export async function handleChat(req: Request, model: LanguageModel | null) {
  if (!sameOrigin(req)) return fail(403, "forbidden");
  const raw = await req.text();
  if (raw.length > 40_000) return fail(413, "too_large");
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return fail(400, "bad_request");
  }
  const body = Body.safeParse(json);
  if (!body.success || body.data.messages.at(-1)?.role !== "user") return fail(400, "bad_request");
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (!allow(ip)) return fail(429, "rate_limited");
  if (!model) return fail(503, "unavailable");

  const result = streamText({
    model,
    instructions: systemPrompt(),
    messages: body.data.messages,
    tools,
    stopWhen: isStepCount(2),
    // After one card, only text may follow.
    prepareStep: ({ stepNumber }) => (stepNumber > 0 ? { activeTools: [] } : {}),
    maxOutputTokens: MAX_OUTPUT_TOKENS,
    maxRetries: 1,
    abortSignal: AbortSignal.any([req.signal, AbortSignal.timeout(25_000)]),
    providerOptions: { google: { thinkingConfig: { thinkingLevel: "minimal" } } },
    onError: ({ error }) => console.error("chat:", error instanceof Error ? error.message : "unknown error"),
  });

  // The profile card is the whole answer to "who are you"; the model's text would only repeat it.
  const intro = /\bwho are you\b|\babout (you|yourself)\b/i.test(body.data.messages.at(-1)!.content);

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (line: object) => controller.enqueue(encoder.encode(JSON.stringify(line) + "\n"));
      let card = false;
      let text = false;
      let profileShown = false;
      try {
        for await (const part of result.stream) {
          if (part.type === "tool-call" && !card && cardOf[part.toolName]) {
            card = true;
            profileShown = cardOf[part.toolName] === "profile";
            send({ card: cardOf[part.toolName] });
          } else if (part.type === "text-delta" && part.text && !(intro && profileShown)) {
            text = true;
            send({ text: part.text });
          } else if (part.type === "error") {
            throw part.error;
          }
        }
        if (!card && !text) send({ error: "unavailable" });
      } catch (e) {
        const status = (e as { statusCode?: number })?.statusCode;
        send({ error: status === 429 ? "quota" : "unavailable" });
      }
      try {
        controller.close();
      } catch {
        // the visitor already left
      }
    },
  });

  return new Response(stream, { headers: { "content-type": "application/x-ndjson", "cache-control": "no-store" } });
}
