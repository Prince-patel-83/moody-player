
const mongoose = require("mongoose");

const FavsongSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    song: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "song"
        }
    ],

    mood: {
        type: String,
        enum: [
            "happy",
            "sad",
            "romantic",
            "relaxed",
            "energetic",
            "angry",
        ],
        required: true,
        lowercase: true,
        trim: true
    }

}, { timestamps: true });

// One mood collection per user
FavsongSchema.index(
    { user: 1, mood: 1 },
    { unique: true }
);

const Favsong = mongoose.model("Favsong", FavsongSchema);

module.exports = Favsong;
