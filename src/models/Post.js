import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    title: { type: String, minLength: 5, maxLength: 30, required: true },
    content: { type: String, minLength: 10, required: true },
    hashtags: [{ type: String }],
    imageUrl: String,
    createdAt: { type: Date, default: Date.now },
    updatedAt: Date,
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

export default mongoose.model("Post", postSchema);
