import { verifyToken } from "../utils/jwt.js";

export default async function protectAdmin(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized: No token" });
    }
    const token = authHeader.split(" ")[1];
    const decoded = verifyToken(token);
    if (decoded.role !== "admin") {
        return res.status(401).json({ message: "Unauthorized: Invalid/Expired token" });
    } else{
        req.admin = decoded;
        next()
    }

}