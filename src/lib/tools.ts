import { tool } from "ai";
import { z } from "zod";
import type { CardName } from "./answers";

const descriptions: Record<CardName, string> = {
  profile: "Photo, name, city and short bio. For who I am.",
  projects: "My three projects with details. For questions about projects or one of them.",
  skills: "Technical skills by group.",
  experience: "Education.",
  leadership: "Leadership roles, extracurricular activities, proudest moment, hobbies and books.",
  certifications: "Certifications.",
  contact: "E-mail, LinkedIn and GitHub.",
  resume: "Downloadable resume PDF.",
  availability: "Internship roles, location and start date.",
};

// The small model tends to restate a card. The result tells it what is already on screen.
const onScreen: Partial<Record<CardName, string>> = {
  profile:
    "The visitor now sees my name, city, degree, college, graduation year, what I build and that I am available for an internship. " +
    "Do not state any of these again. If the question asked for something else, answer only that. Otherwise reply with one short sentence inviting a question about my projects or skills.",
};

export const cardOf: Record<string, CardName> = {};

export const tools = Object.fromEntries(
  (Object.keys(descriptions) as CardName[]).map((card) => {
    const name = `show${card[0].toUpperCase()}${card.slice(1)}`;
    cardOf[name] = card;
    return [name, tool({ description: descriptions[card], inputSchema: z.object({}), execute: async () => ({ shown: true, note: onScreen[card] }) })];
  }),
);
