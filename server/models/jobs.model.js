import mongoose from "mongoose";
const { Schema } = mongoose;

const SalarySchema = new Schema({
    type: { type: String, enum: ["pm", "pa", "fixed"], default: "pa" },
    value: { type: Number, min: 0 },
}, { _id: false });

const JobSchema = new Schema({
    jdUrl: { type: String, trim: true },
    title: { type: String, required: true, trim: true, index: true },
    company: { type: String, required: true, trim: true },
    website: { type: String, trim: true },
    description: { type: String },
    eligibility: { type: String },
    jobType: { type: String, enum: ["fte", "intern", "contract", "part-time"], default: "fte" },
    jobRole: { type: String, trim: true },
    salary: SalarySchema,
    companyLogoUrl: { type: String, trim: true },
    jobMode: { type: String, enum: ["remote", "hybrid", "onsite"], default: "onsite" },
    location: { type: String, trim: true },
    duration: { type: String, trim: true },
    postedBy: { type: Schema.Types.ObjectId, ref: "Admin" },
    isActive: { type: Boolean, default: true },
    skills: [{ type: String, trim: true }],
    minExperience: { type: Number, default: 0 },
}, { timestamps: true });

JobSchema.index({ title: "text", company: "text", description: "text", skills: "text" });

export default mongoose.model("Job", JobSchema);