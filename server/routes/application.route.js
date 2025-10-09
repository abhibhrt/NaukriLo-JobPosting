import express from "express";
import { createApplication, getUserApplications, getApplicationById } from "../controllers/application.controller.js";
import validateRequest from "../middlewares/validate.request.js";
import { createApplicationSchema } from "../validators/application.validation.js";
import protectUser from "../middlewares/auth.users.js";

const router = express.Router();

/**
 * @route   POST /api/applications
 * @desc    Apply for a job (authenticated users only)
 */
router.post("/", protectUser, validateRequest(createApplicationSchema), createApplication);

/**
 * @route   GET /api/applications/my
 * @desc    Get all applications of the logged-in user
 */
router.get("/my", protectUser, getUserApplications);

/**
 * @route   GET /api/applications/:id
 * @desc    Get application by ID (only if owned by user)
 */
router.get("/:id", protectUser, getApplicationById);

export default router;