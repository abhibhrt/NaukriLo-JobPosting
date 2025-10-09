import express from "express";
import { createJob, getJobs, getJobById, updateJob, deleteJob } from "../controllers/jobs.controller.js";
import { createJobSchema } from "../validators/job.validation.js";
import validateRequest from "../middlewares/validate.request.js";
import protectAdmin from "../middlewares/auth.admin.js";

const router = express.Router();

/**
 * @route   POST /api/jobs
 * @desc    Create a new job
 */
router.post("/", protectAdmin, validateRequest(createJobSchema), createJob);

/**
 * @route   GET /api/jobs
 * @desc    Get all jobs
 */
router.get("/", getJobs);

/**
 * @route   GET /api/jobs/:id
 * @desc    Get job by ID
 */
router.get("/:id", getJobById);

/**
 * @route   PUT /api/jobs/:id
 * @desc    Update job by ID
 */
router.put("/:id", protectAdmin, validateRequest(createJobSchema.partial()), updateJob);

/**
 * @route   DELETE /api/jobs/:id
 * @desc    Soft delete job (mark inactive)
 */
router.delete("/:id", protectAdmin, deleteJob);

export default router;