import { z } from "zod";

export const createAdminSchema = z.object({
    username: z.string().min(3),
    name: z.string().optional(),
    email: z.string().optional(),
    password: z.string().min(8),
});