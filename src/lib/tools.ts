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

export const cardOf: Record<string, CardName> = {};

export const tools = Object.fromEntries(
  (Object.keys(descriptions) as CardName[]).map((card) => {
    const name = `show${card[0].toUpperCase()}${card.slice(1)}`;
    cardOf[name] = card;
    return [name, tool({ description: descriptions[card], inputSchema: z.object({}), execute: async () => ({ shown: true }) })];
  }),
);
