import { z } from "zod";

export const insertPromptSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  fullDescription: z.string().min(1),
  category: z.string().min(1),
  difficulty: z.string().min(1),
  language: z.string().min(1),
  estimatedTime: z.string().min(1),
  learningObjectives: z.string().optional(),
  examples: z.string().optional(),
  constraints: z.string().optional(),
});

export type InsertPrompt = z.infer<typeof insertPromptSchema>;

export type Prompt = InsertPrompt & {
  id: string;
  likes: number;
};
