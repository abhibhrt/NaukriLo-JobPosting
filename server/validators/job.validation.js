import { z } from "zod";

const salarySchema = z.object({
    type: z.enum(["pm", "pa", "fixed"]).optional(),
    value: z.number().nonnegative().optional(),
}).optional();

export const createJobSchema = z.object({
    jdUrl: z.string().url().optional(),
    title: z.string().min(2),
    company: z.string().min(2),
    website: z.string().url().optional(),
    description: z.string().optional(),
    eligibility: z.string().optional(),
    jobType: z.enum(["fte", "intern", "contract", "part-time"]).optional(),
    jobRole: z.string().optional(),
    salary: salarySchema,
    companyLogoUrl: z.string().url().optional(),
    jobMode: z.enum(["remote", "hybrid", "onsite"]).optional(),
    location: z.string().optional(),
    duration: z.string().optional(),
    skills: z.array(z.string()).optional(),
    minExperience: z.number().min(0).optional(),
});