import mongoose from "mongoose";
const { Schema } = mongoose;

const ApplicationSchema = new Schema({
    jobId: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    coverLetter: { type: String },
    resumeUrl: { type: String, trim: true },
    appliedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ["applied", "shortlisted", "rejected", "hired"], default: "applied" },
}, { timestamps: true });

ApplicationSchema.index({ jobId: 1, userId: 1 }, { unique: true });

export default mongoose.model("Application", ApplicationSchema);