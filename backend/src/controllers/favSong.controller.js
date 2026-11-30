const FavsongModel = require("../models/favsong.model");
const SongModel = require("../models/song.model");



const favSongController = async (req, res) => {
    try {
        const userId = req.userId;
        const { songId, mood } = req.body;

        if (!songId || !mood) {
            return res.status(400).json({
                message: "songId and mood are required",
                success: false
            });
        }

        const allowedMoods = [
            "happy",
            "sad",
            "angry",
            "romantic",
            "relaxed",
            "energetic"
        ];


        const normalizedMood = mood.trim().toLowerCase();

        if (!allowedMoods.includes(normalizedMood)) {
            return res.status(400).json({
                message: "Invalid mood",
                success: false
            });
        }
        
        // Check whether song exists
        const songExists = await SongModel.findById(songId);

        if (!songExists) {
            return res.status(404).json({
                message: "Song not found",
                success: false
            });
        }

        // Find user's existing mood collection
        let favSong = await FavsongModel.findOne({
            user: userId,
            mood: normalizedMood
        });

        if (favSong) {

            // Prevent duplicate songs
            if (favSong.song.some(id => id.toString() === songId)) {
                return res.status(409).json({
                    message: "Song already exists in favourites",
                    success: false
                });
            }

            // Add song to existing collection
            favSong.song.push(songId);

            await favSong.save();

        } else {

            // Create new mood collection
            favSong = await FavsongModel.create({
                user: userId,
                song: [songId],
                mood: normalizedMood
            });
        }

        return res.status(201).json({
            message: "Favorite song added successfully",
            favSong,
            success: true
        });

    } catch (error) {
        console.error("Favorite song error:", error);

        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
};


// ==================================
// GET ALL FAVOURITE SONGS
// ==================================

const getFavSongController = async (req, res) => {
    try {
        const userId = req.userId;

        const favSongs = await FavsongModel.find({
            user: userId
        })
        .populate("song")
        .sort({ _id: -1 });

        return res.status(200).json({
            message: "Favorite songs fetched successfully",
            favSongs,
            success: true
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
};


// ==================================
// REMOVE ONE FAVOURITE SONG
// ==================================

const removeFavSongController = async (req, res) => {
    try {
        const userId = req.userId;
        const { songId , mood } = req.body;

        if (!songId || !mood) {
            return res.status(400).json({
                message: "songId and mood are required",
                success: false
            });
        }

        const favSong = await FavsongModel.findOne({
            user: userId,
            mood: mood.trim().toLowerCase()
        });

        if (!favSong) {
            return res.status(404).json( {
                message: "Favorite collection not found",
                success: false 
            });
        }

        favSong.song = favSong.song.filter(
            id => id.toString() !== songId
        );

        // Delete collection if no songs remain
        if (favSong.song.length === 0) {
            await FavsongModel.findByIdAndDelete(favSong._id);
        } else {
            await favSong.save();
        }

        return res.status(200).json({
            message: "Favorite song removed successfully",
            success: true
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
};


// ==================================
// DELETE COMPLETE MOOD COLLECTION
// ==================================

const deleteFavMoodController = async (req, res) => {
    try {
        const userId = req.userId;
        const { mood } = req.body;

        if (!mood) {
            return res.status(400).json({
                message: "Mood is required",
                success: false
            });
        }

        const deleted = await FavsongModel.findOneAndDelete({
            user: userId,
            mood: mood.trim().toLowerCase()
        });

        if (!deleted) {
            return res.status(404).json({
                message: "Favorite mood not found",
                success: false
            });
        }

        return res.status(200).json({
            message: "Favorite mood deleted successfully",
            success: true
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
};


module.exports = {
    favSongController,
    getFavSongController,
    removeFavSongController,
    deleteFavMoodController
};
