// Fixed answers, shown only when the AI is unavailable so that the topic cards still work.
export type CardName =
  | "profile" | "projects" | "skills" | "experience" | "leadership" | "certifications" | "contact" | "resume" | "availability";
export type Answer = { card?: CardName; text: string };

// Questions that need a personal answer are passed on to e-mail.
const askByEmail: Answer = { text: "Please write to me by e-mail to discuss this." };

const rules: [RegExp, Answer][] = [
  [/resume|cv\b/i, { card: "resume", text: "You can download my resume above." }],
  [/hire|why should/i, askByEmail],
  [/hard problem|challenge/i, askByEmail],
  [/response/i, { card: "projects", text: "In Response, a team of four, I deployed the platform on AWS, integrated sign-in, access control and the event pipeline, and set up builds, tests and monitoring." }],
  [/project/i, { card: "projects", text: "These are three projects I have worked on. Select a card for the details." }],
  [/skill|technolog|stack/i, { card: "skills", text: "My work covers Python, machine learning, backend development and deployment on AWS." }],
  [/intern|available|availability/i, { card: "availability", text: "I am available for an internship immediately." }],
  [/certif/i, { card: "certifications", text: "These are my certifications." }],
  [/leader|extracurricular|proud|hobb|interest|book|fun/i, { card: "leadership", text: "Here are my leadership roles and hobbies." }],
  [/education|college|cgpa/i, { card: "experience", text: "Here is my education." }],
  [/contact|email|reach|linkedin|github/i, { card: "contact", text: "E-mail is the best way to reach me." }],
  [/based|where|location|city/i, { text: "I am based in Pune, Maharashtra." }],
  [/who are you|about (you|yourself)/i, { card: "profile", text: "I study AI and ML at VIT Pune, and I have built and deployed software in Python and on AWS." }],
];

export function answerFor(question: string): Answer {
  return (
    rules.find(([re]) => re.test(question))?.[1] ?? {
      text: "I cannot answer that right now. You can choose a topic below or write to me by e-mail.",
    }
  );
}
