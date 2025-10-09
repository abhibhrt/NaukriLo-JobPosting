import { verifyToken } from "../utils/jwt.js";
import User from "../models/users.model.js";

export default async function protectUser(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized: No token" });
    }
    const token = authHeader.split(" ")[1];
    try {
        const decoded = verifyToken(token);
        req.user = await User.findById(decoded.id).select("-password");
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized: Invalid token" });
        }
        next();
    } catch (err) {
        return res.status(401).json({ message: "Unauthorized: Invalid/Expired token" });
    }
}