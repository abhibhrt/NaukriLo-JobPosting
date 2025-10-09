import mongoose from "mongoose";
import Job from "../models/jobs.model.js";

export const createJob = async (req, res) => {
    try {
        const newJob = await Job.create(req.validatedBody);
        res.status(201).json({
            ok: true,
            message: "Job created successfully",
            data: newJob,
        });
    } catch (err) {
        console.error("Error creating job:", err);
        res.status(500).json({ ok: false, message: "Internal server error" });
    }
};

export const getJobs = async (req, res) => {
    try {

        const jobs = await Job.find({})
            .sort({ createdAt: -1 });

        res.json({
            ok: true,
            data: jobs
        });

    } catch (err) {
        console.error("Error fetching jobs:", err);
        res.status(500).json({ ok: false, message: "Internal server error" });
    }
};

export const getJobById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({ ok: false, message: "Invalid job ID" });

        const job = await Job.findById(id);
        if (!job)
            return res.status(404).json({ ok: false, message: "Job not found" });

        res.json({ ok: true, data: job });
    } catch (err) {
        console.error("Error fetching job:", err);
        res.status(500).json({ ok: false, message: "Internal server error" });
    }
};

export const updateJob = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({ ok: false, message: "Invalid job ID" });

        const updatedJob = await Job.findByIdAndUpdate(id, req.validatedBody, {
            new: true,
            runValidators: true,
        });

        if (!updatedJob)
            return res.status(404).json({ ok: false, message: "Job not found" });

        res.json({
            ok: true,
            message: "Job updated successfully",
            data: updatedJob,
        });
    } catch (err) {
        console.error("Error updating job:", err);
        res.status(500).json({ ok: false, message: "Internal server error" });
    }
};


export const deleteJob = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({ ok: false, message: "Invalid job ID" });

        const job = await Job.findById(id);
        if (!job)
            return res.status(404).json({ ok: false, message: "Job not found" });

        await job.deleteOne();

        res.json({ ok: true, message: "Job deleted successfully" });
    } catch (err) {
        console.error("Error deleting job:", err);
        res.status(500).json({ ok: false, message: "Internal server error" });
    }
};