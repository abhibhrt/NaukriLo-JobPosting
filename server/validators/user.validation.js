import { z } from "zod";

const phoneRegex = /^[+]?[\d\s\-]{7,20}$/;

const EducationSchema = z.object({
    university: z.string().optional(),
    course: z.string().optional(),
    department: z.string().optional(),
    yop: z.number().int().min(1900).max(new Date().getFullYear()).optional(),
});

const ExperienceSchema = z.object({
    experience: z.number().min(0).optional(),
    company: z.string().optional(),
    role: z.string().optional(),
    salary: z.number().optional(),
    noticePeriod: z.number().optional(),
});

const AddressSchema = z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    pincode: z.string().optional(),
    state: z.string().optional(),
});

export const createUserSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    number: z.string().regex(phoneRegex, "Invalid phone format"),
    password: z.string().min(8).max(128).refine(p => /\d/.test(p) && /[A-Z]/.test(p), {
        message: "Password must contain an uppercase letter and a number",
    }),
    address: AddressSchema.optional(),
    resumeUrl: z.string().url().optional(),
    skills: z.array(z.string()).optional(),
    education: z.array(EducationSchema).optional(),
    experience: z.array(ExperienceSchema).optional(),
});

export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});