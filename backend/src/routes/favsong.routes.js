const express = require("express")
const router = express.Router();

const {
    favSongController,
    getFavSongController,
    removeFavSongController,
    deleteFavMoodController
} = require("../controllers/favSong.controller");

const protect = require("../middleware/auth.middleware");

// Add favourite
router.post("/add", protect, favSongController);

// Get all favourites
router.get("/all", protect  , getFavSongController);

// Remove one song
router.delete("/remove", protect, removeFavSongController);

// Delete complete mood
router.delete("/delete-mood", protect, deleteFavMoodController);


module.exports = router;
