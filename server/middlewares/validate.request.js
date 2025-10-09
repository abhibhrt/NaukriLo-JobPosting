export default function validateRequest(zodSchema) {
    return (req, res, next) => {
        const result = zodSchema.safeParse(req.body);
        if (!result.success) {
            const errors = result.error.errors.map(e => ({
                path: e.path.join("."),
                message: e.message,
            }));
            return res.status(400).json({ ok: false, errors });
        }
        req.validatedBody = result.data;
        next();
    };
}