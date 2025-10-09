import { generateToken } from "../utils/jwt.js";
import bcrypt from "bcrypt";
import Admin from "../models/admins.model.js";

export const adminLogin = async (req, res) => {
    try {
        const { username, password } = req.validatedBody;

        // Check if any admin exists
        const existingAdmins = await Admin.find();
        if (existingAdmins.length === 0) {
            // Create default admin
            const defaultAdmin = new Admin({
                username: "abhibhrt",
                name: "Abhishek Bharti",
                email: "adjack720@gmail.com",
                password: "Bharti%7843",
                role: "admin",
            });
            await defaultAdmin.save();
            console.log("Default admin created:", defaultAdmin.username);
        }

        // Find admin by email
        const admin = await Admin.findOne({ username });
        if (!admin)
            return res.status(404).json({ ok: false, message: "Admin not found" });

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch)
            return res.status(401).json({ ok: false, message: "Invalid credentials" });

        // Update last login
        admin.lastLogin = new Date();
        await admin.save();

        // Generate JWT
        const token = generateToken({ id: admin._id, role: "admin" });

        res.json({
            ok: true,
            message: "Login successful",
            data: {
                admin: {
                    id: admin._id,
                    username: admin.username,
                    email: admin.email,
                    role: admin.role,
                    name: admin.name,
                },
                token,
            },
        });
    } catch (err) {
        console.error("Error in admin login:", err);
        res.status(500).json({ ok: false, message: "Internal server error" });
    }
};

export const adminDetails = async (req, res) => {
    try {
        const admin = await Admin.findOne({ username: "abhibhrt" });
        res.json({
            ok: true,
            message: "Authenticated Admin",
            data: {
                id: admin._id,
                username: admin.username,
                email: admin.email,
                role: admin.role,
                name: admin.name,
            }
        });
    } catch (err) {
        res.status(500).json({ ok: false, message: "internal server error" });
    }
};