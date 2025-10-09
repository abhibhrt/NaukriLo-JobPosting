import { z } from "zod";

export const createApplicationSchema = z.object({
    jobId: z.string().length(24),
    coverLetter: z.string().optional(),
    resumeUrl: z.string().url().optional(),
});