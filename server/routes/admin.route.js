import express from "express";
import { adminLogin, adminDetails } from "../controllers/admin.controller.js";
import validateRequest from "../middlewares/validate.request.js";
import { createAdminSchema } from "../validators/admin.validation.js";
import protectAdmin from "../middlewares/auth.admin.js";

const router = express.Router();

/**
 * @route   POST /api/admin/login
 * @desc    Login admin or create default admin if not exists
 */
router.post("/login", validateRequest(createAdminSchema), adminLogin);

/**
 * @route   Get /api/admin/self
 * @desc    Check admin is authenticated
 */
router.get("/self",protectAdmin, adminDetails);

export default router;