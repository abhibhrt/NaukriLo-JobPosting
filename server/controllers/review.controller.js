import Reviews from '../models/reviews.model.js';
import mongoose from 'mongoose';

// CREATE REVIEW
export const createReview = async (req, res) => {
  try {
    const { rating, comment } = req.validatedBody;
    const userId = req.user._id;

    // Check if user already submitted a review
    const existing = await Reviews.findOne({ userId });
    if (existing)
      return res.status(400).json({
        ok: false,
        message: "Review already submitted by you",
      });

    const review = await Reviews.create({
      userId,
      rating,
      comment,
    });

    res.status(201).json({
      ok: true,
      message: "Review has been submitted",
      data: review,
    });
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message });
  }
};

// READ ALL REVIEWS
export const readReview = async (req, res) => {
  try {
    const allReviews = await Reviews.find().populate('userId', 'name');

    res.status(200).json({
      ok: true,
      message: "Fetched successfully",
      data: allReviews,
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      message: err.message || "Unable to fetch reviews",
    });
  }
};

// UPDATE REVIEW
export const updateReview = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ ok: false, message: "Invalid review ID" });

    const review = await Reviews.findById(id);
    if (!review)
      return res.status(404).json({ ok: false, message: "Review not found" });

    // Ownership check
    if (review.userId.toString() !== userId.toString())
      return res.status(403).json({
        ok: false,
        message: "You are not authorized to update this review",
      });

    const updated = await Reviews.findByIdAndUpdate(id, req.validatedBody, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      ok: true,
      message: "Review updated successfully",
      data: updated,
    });
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message });
  }
};

// DELETE REVIEW
export const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ ok: false, message: "Invalid review ID" });

    const review = await Reviews.findById(id);
    if (!review)
      return res.status(404).json({ ok: false, message: "Review not found" });

    // Ownership check
    if (review.userId.toString() !== userId.toString())
      return res.status(403).json({
        ok: false,
        message: "You are not authorized to delete this review",
      });

    await Reviews.findByIdAndDelete(id);

    res.status(200).json({
      ok: true,
      message: "Review deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message });
  }
};