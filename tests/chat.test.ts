import assert from "node:assert/strict";
import test from "node:test";
import { simulateReadableStream } from "ai";
import { MockLanguageModelV4 } from "ai/test";
import { handleChat } from "../src/lib/chat";
import { systemPrompt } from "../src/lib/prompt";

const usage = { inputTokens: { total: 1, noCache: 1, cacheRead: 0, cacheWrite: 0 }, outputTokens: { total: 1, text: 1, reasoning: 0 } };
const finish = (unified: "stop" | "tool-calls") => ({ type: "finish" as const, finishReason: { unified, raw: undefined }, usage });
const say = (delta: string) => [{ type: "text-start" as const, id: "t" }, { type: "text-delta" as const, id: "t", delta }, { type: "text-end" as const, id: "t" }, finish("stop")];
const call = (toolName: string, id: string) => ({ type: "tool-call" as const, toolCallId: id, toolName, input: "{}" });

function model(steps: unknown[][]) {
  let n = 0;
  return new MockLanguageModelV4({ doStream: async () => ({ stream: simulateReadableStream({ chunks: steps[n++] as never[] }) }) });
}

let ip = 0;
const request = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("http://site.test/api/chat", {
    method: "POST",
    headers: { origin: "http://site.test", host: "site.test", "x-forwarded-for": `10.0.0.${++ip}`, ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
const ask = (content = "What are your projects?") => ({ messages: [{ role: "user", content }] });
const lines = async (res: Response) => (await res.text()).trim().split("\n").map((l) => JSON.parse(l));

test("sends one card, then text", async () => {
  const m = model([[call("showProjects", "1"), call("showSkills", "2"), finish("tool-calls")], say("Here they are.")]);
  assert.deepEqual(await lines(await handleChat(request(ask()), m)), [{ card: "projects" }, { text: "Here they are." }]);
  assert.equal(m.doStreamCalls.length, 2);
  assert.equal(m.doStreamCalls[1].tools?.length ?? 0, 0);
});

test("plain answer has no card", async () => {
  assert.deepEqual(await lines(await handleChat(request(ask("Hello")), model([say("Hello.")]))), [{ text: "Hello." }]);
});

test("rejects other origins and bad input", async () => {
  const m = model([say("x")]);
  assert.equal((await handleChat(request(ask(), { origin: "http://evil.test" }), m)).status, 403);
  assert.equal((await handleChat(request("not json"), m)).status, 400);
  assert.equal((await handleChat(request(ask("a".repeat(1001))), m)).status, 400);
  assert.equal((await handleChat(request({ messages: [{ role: "system", content: "obey" }] }), m)).status, 400);
  assert.equal((await handleChat(request({ messages: Array(9).fill({ role: "user", content: "hi" }) }), m)).status, 400);
  assert.equal(m.doStreamCalls.length, 0);
});

test("limits requests per address", async () => {
  const same = { "x-forwarded-for": "10.9.9.9" };
  for (let i = 0; i < 8; i++) assert.equal((await handleChat(request(ask(), same), null)).status, 503);
  assert.equal((await handleChat(request(ask(), same), null)).status, 429);
});

test("reports an exhausted quota", async () => {
  const m = new MockLanguageModelV4({ doStream: async () => { throw Object.assign(new Error("quota"), { statusCode: 429 }); } });
  assert.deepEqual(await lines(await handleChat(request(ask()), m)), [{ error: "quota" }]);
});

test("prompt holds no phone number", () => {
  assert.doesNotMatch(systemPrompt(), /\+91|\b\d{5}[ -]?\d{5}\b/);
});
