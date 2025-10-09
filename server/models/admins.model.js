import mongoose from "mongoose";
import bcrypt from "bcrypt";
const { Schema } = mongoose;

const AdminSchema = new Schema({
    username: { type: String, required: true, unique: true, trim: true },
    name: { type: String, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["superadmin", "admin", "moderator"], default: "admin" },
    lastLogin: { type: Date },
}, { timestamps: true });

AdminSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 12);
    next();
});

AdminSchema.methods.comparePassword = async function (candidate) {
    return bcrypt.compare(candidate, this.password);
};

export default mongoose.model("Admin", AdminSchema);