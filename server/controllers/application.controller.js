import mongoose from "mongoose";
import Application from "../models/applications.model.js";
import Job from "../models/jobs.model.js";

export const createApplication = async (req, res) => {
    try {
        const { jobId, coverLetter, resumeUrl } = req.validatedBody;
        const userId = req.user._id;

        // Validate job existence
        if (!mongoose.Types.ObjectId.isValid(jobId))
            return res.status(400).json({ ok: false, message: "Invalid job ID" });

        const job = await Job.findById(jobId);
        if (!job)
            return res.status(404).json({ ok: false, message: "Job not found" });

        // Prevent duplicate applications
        const existing = await Application.findOne({ jobId, userId });
        if (existing)
            return res
                .status(400)
                .json({ ok: false, message: "You have already applied for this job" });

        // Create new application
        const application = await Application.create({
            jobId,
            userId,
            coverLetter,
            resumeUrl,
        });

        res.status(201).json({
            ok: true,
            message: "Application submitted successfully",
            data: application,
        });
    } catch (err) {
        console.error("Error creating application:", err);
        res.status(500).json({ ok: false, message: "Internal server error" });
    }
};

export const getUserApplications = async (req, res) => {
    try {
        const userId = req.user._id;

        const applications = await Application.find({ userId })
            .populate("jobId", "title company jobMode location salary")
            .sort({ createdAt: -1 });

        res.json({ ok: true, data: applications });
    } catch (err) {
        console.error("Error fetching user applications:", err);
        res.status(500).json({ ok: false, message: "Internal server error" });
    }
};

export const getApplicationById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({ ok: false, message: "Invalid application ID" });

        const application = await Application.findById(id).populate(
            "jobId",
            "title company jobMode location salary"
        );

        if (!application)
            return res.status(404).json({ ok: false, message: "Application not found" });

        // Ensure user owns the application
        if (application.userId.toString() !== req.user._id.toString())
            return res.status(403).json({ ok: false, message: "Unauthorized access" });

        res.json({ ok: true, data: application });
    } catch (err) {
        console.error("Error fetching application:", err);
        res.status(500).json({ ok: false, message: "Internal server error" });
    }
};