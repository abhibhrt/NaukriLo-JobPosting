import User from "../models/users.model.js";
import { generateToken } from "../utils/jwt.js";

export const signup = async (req, res) => {
    try {
        const { name, email, number, password } = req.validatedBody;

        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: "Email already in use" });
        }

        const user = new User({ name, email, number, password });
        await user.save();

        const token = generateToken({ id: user._id, role: "user" });
        res.status(201).json({
            message: "User registered successfully",
            token,
            user: { id: user._id, name: user.name, email: user.email },
        });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

export const signin = async (req, res) => {
    try {
        const { email, password } = req.validatedBody;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid credentials" });

        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        const token = generateToken({ id: user._id, role: "user" });
        res.json({
            message: "Login successful",
            token,
            user: { id: user._id, name: user.name, email: user.email },
        });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

export const updateUser = async (req, res) => {
    try {
        const updates = req.body;
        const allowedFields = [
            "name",
            "number",
            "address",
            "resumeUrl",
            "skills",
            "education",
            "experience",
        ];

        const filteredUpdates = {};
        for (let key of allowedFields) {
            if (updates[key] !== undefined) {
                filteredUpdates[key] = updates[key];
            }
        }

        const user = await User.findByIdAndUpdate(
            req.user._id,
            { $set: filteredUpdates },
            { new: true }
        ).select("-password");

        res.json({ message: "User updated successfully", user });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

export const meUser = async (req, res) => {
    console.log(req.user)
    res.json({ ok: true, data: req.user });
};