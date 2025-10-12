import mongoose from "mongoose";
const { Schema } = mongoose;

const ReviewSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        trim: true,
        required: true,
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
        required: true,
    },
    comment: {
        type: String,
        maxlength: 100,
        trim: true,
        required: true,
    }
}, {
    timestamps: true
});

ReviewSchema.index({ userId: 1 });

export default mongoose.model("Reviews", ReviewSchema);