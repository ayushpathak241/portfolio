export const topics = [
  { key: "Me", color: "#329696", question: "Who are you? I want to know more about you." },
  { key: "Projects", color: "#3E9858", question: "What are your projects?" },
  { key: "Skills", color: "#856ED9", question: "What are your skills?" },
  { key: "Leadership", color: "#B95F9D", question: "What leadership roles and extracurricular activities have you taken part in?" },
  { key: "Certificates", color: "#D9663B", question: "Which certifications do you have?" },
  { key: "Contact", color: "#C19433", question: "How can I contact you?" },
] as const;

export const drawerGroups = [
  { name: "Me", questions: ["Who are you?", "What are your interests?", "Which books do you read?"] },
  { name: "Professional", questions: ["Can I see your resume?", "Why should we hire you?", "What is your education?", "Are you available for an internship?"] },
  { name: "Projects", questions: ["What are your projects?", "What was a hard problem you solved?", "What did you do in Response?"] },
  { name: "Skills", questions: ["What are your skills?"] },
  { name: "Leadership", questions: ["What leadership roles have you held?", "What is your proudest achievement?", "What are your hobbies?"] },
  { name: "Certificates", questions: ["Which certifications do you have?"] },
  { name: "Contact & Future", questions: ["How can I contact you?", "Where are you based?"] },
];

export const highlighted = ["Who are you?", "Can I see your resume?", "What are your projects?", "What are your skills?", "How can I contact you?"];
