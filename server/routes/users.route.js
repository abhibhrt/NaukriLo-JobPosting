import express from "express";
import { signup, signin, updateUser, meUser } from "../controllers/users.controller.js";
import { createUserSchema, loginSchema } from "../validators/user.validation.js";
import validateRequest from "../middlewares/validate.request.js";
import protectUser from "../middlewares/auth.users.js";

const router = express.Router();

/**
 * @route   POST /api/users/signup
 * @desc    Register a new user
 */
router.post("/signup", validateRequest(createUserSchema), signup);

/**
 * @route   POST /api/users/login
 * @desc    Login user
 */
router.post("/signin", validateRequest(loginSchema), signin);

/**
 * @route   GET /api/users/me
 * @desc    get users details (protected)
 */
router.get("/me", protectUser, meUser);

/**
 * @route   PUT /api/users/update
 * @desc    Update user details (protected)
 */
router.put("/update", protectUser, updateUser);

export default router;