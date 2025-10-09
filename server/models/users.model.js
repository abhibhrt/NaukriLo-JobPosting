import mongoose from "mongoose";
import bcrypt from "bcrypt";
const { Schema } = mongoose;

const ExperienceSchema = new Schema({
    experience: { type: Number, default: 0 },
    company: { type: String, trim: true },
    role: { type: String, trim: true },
    salary: { type: Number },
    noticePeriod: { type: Number },
}, { _id: false });

const EducationSchema = new Schema({
    university: { type: String, trim: true },
    course: { type: String, trim: true },
    department: { type: String, trim: true },
    yop: { type: Number },
}, { _id: false });

const AddressSchema = new Schema({
    street: { type: String, trim: true },
    city: { type: String, trim: true },
    pincode: { type: String, trim: true },
    state: { type: String, trim: true },
}, { _id: false });

const UserSchema = new Schema({
    name: { type: String, required: true, trim: true, index: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    number: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },

    address: AddressSchema,
    resumeUrl: { type: String, trim: true },
    skills: [{ type: String, trim: true }],
    education: [EducationSchema],
    experience: [ExperienceSchema],
    applications: [{ type: Schema.Types.ObjectId, ref: "Application" }],

    role: { type: String, enum: ["user", "recruiter"], default: "user" },
    isVerified: { type: Boolean, default: false },
}, { timestamps: true });

UserSchema.index({ name: "text", skills: "text" });

const SALT_ROUNDS = 12;
UserSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, SALT_ROUNDS);
    next();
});

UserSchema.methods.comparePassword = async function (candidate) {
    return bcrypt.compare(candidate, this.password);
};

export default mongoose.model("User", UserSchema);