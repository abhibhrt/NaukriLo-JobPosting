import express from 'express';
import protectUser from '../middlewares/auth.users.js';
import validateRequest from '../middlewares/validate.request.js';
import { createReviewSchema } from '../validators/review.validation.js';
import { createReview, readReview, updateReview, deleteReview } from "../controllers/review.controller.js";

const router = express.Router()

/** 
 * @route   POST /api/reviews
 * @desc    for giving feedback about services ( authenticated users only )
 */
router.post("/", protectUser, validateRequest(createReviewSchema), createReview);

/**
 * @route   GET /api/reviews
 * @desc    read all the reviews
 */
router.get("/", readReview);

/**
 * @route   PUT /api/reviews/id
 * @desc    update the review
 */
router.put("/:id", protectUser, validateRequest(createReviewSchema), updateReview);

/**
 * @route   DELETE /api/reviews/id
 * @desc    delete review
 */
router.delete("/:id", protectUser, deleteReview);

export default router;