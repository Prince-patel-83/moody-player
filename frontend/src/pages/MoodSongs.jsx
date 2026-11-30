
import { useContext, useState } from "react";
import { songcontext } from "../Wrapper.jsx";
import { Addtofav, Removetofav } from "../store/songAction.jsx";
import { toast } from "react-toastify";
import "./MoodSongs.css";

const normalizeMood = (mood = "") => {
  const value = mood.trim().toLowerCase();

  const moodMap = {
    "bright mood": "happy",
    "soft mood": "sad",
    "intense mood": "angry",
    "warm mood": "romantic",
    "calm mood": "relaxed",
    "energy mood": "energetic"
  };

  return moodMap[value] || value;
};

const getSongId = (song) => {
  return (song?._id || song?.id)?.toString();
};

const MoodSongs = () => {

  const {
    Songs = [],
    setCurrentPlaylistSongs,
    currentPlaylistSongs = [],
    currentIndex,
    setCurrentIndex,
    isPlaying,
    setIsPlaying,
    favSongIds = [],
    setFavSongIds
  } = useContext(songcontext);

  const [actionSong, setActionSong] = useState(null);

  // Play / Pause
  const HandlePlay = (song, idx) => {

    const currentSong = currentPlaylistSongs[currentIndex];

    if (
      getSongId(currentSong) === getSongId(song) &&
      isPlaying
    ) {
      setIsPlaying(false);
      return;
    }

    setCurrentPlaylistSongs(Songs);
    setCurrentIndex(idx);
    setIsPlaying(true);
  };

  // Check current playing song
  const isSongPlaying = (song) => {

    const currentSong = currentPlaylistSongs[currentIndex];

    return (
      getSongId(currentSong) === getSongId(song) &&
      isPlaying
    );
  };

  // Check favourite status
  const isFavourite = (song) => {
    return favSongIds.includes(getSongId(song));
  };

  // Like / Unlike
  const HandleFavourite = async (song) => {

    const songId = getSongId(song);
    const mood = normalizeMood(song.mood);

    if (!songId || !mood) {
      toast.error("Song ID or mood is missing");
      return;
    }

    if (actionSong === songId) return;

    const alreadyFavourite = isFavourite(song);

    try {

      setActionSong(songId);

      if (alreadyFavourite) {

        const response = await Removetofav({
          songId,
          mood
        });

        if (response.data.success) {

          // Instantly update global context
          setFavSongIds((prev) =>
            prev.filter((id) => id !== songId)
          );

          toast.success("Removed from favourites");
        }

      } else {

        const response = await Addtofav({
          songId,
          mood
        });

        if (response.data.success) {

          // Instantly update global context
          setFavSongIds((prev) =>
            prev.includes(songId)
              ? prev
              : [...prev, songId]
          );

          toast.success("Added to favourites");
        }
      }

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to update favourite"
      );

    } finally {
      setActionSong(null);
    }
  };

  return (
    <section className="mood-song-section">

      <div className="mood-song-heading">

        <div>
          <span className="mood-song-eyebrow">
            <i className="ri-sparkling-2-fill"></i>
            PERSONALIZED FOR YOU
          </span>

          <h2>Recommended Songs</h2>

          <p>
            A collection inspired by your current expression.
          </p>
        </div>

        <div className="mood-song-ai-badge">
          <i className="ri-sparkling-2-line"></i>
          AI PICKS
        </div>

      </div>

      <div className="mood-song-list">

        {Songs.length > 0 ? (

          Songs.map((song, idx) => {

            const songId = getSongId(song);

            const playing = isSongPlaying(song);

            const liked = isFavourite(song);

            const processing = actionSong === songId;

            return (

              <div
                className={`mood-song-card ${
                  playing ? "mood-song-card-active" : ""
                }`}
                key={songId || idx}
              >

                <div className="mood-song-number">
                  {String(idx + 1).padStart(2, "0")}
                </div>

                <div className="mood-song-cover">

                  {song.image || song.coverImage ? (

                    <img
                      src={song.image || song.coverImage}
                      alt={song.title || "Song cover"}
                    />

                  ) : (

                    <i className="ri-music-2-fill"></i>

                  )}

                </div>

                <div className="mood-song-details">

                  <h3>
                    {song.title || "Untitled Song"}
                  </h3>

                  <p>
                    {song.artist || "Unknown Artist"}
                  </p>

                </div>

                <div className="mood-song-action">

                  {playing && (
                    <span className="mood-playing-label">
                      <span className="playing-dot"></span>
                      Playing
                    </span>
                  )}

                  {/* Favourite Button */}

                  <button
                    type="button"
                    className={`mood-like-button ${
                      liked ? "liked" : ""
                    }`}
                    onClick={() => HandleFavourite(song)}
                    disabled={processing || !songId}
                    aria-label={
                      liked
                        ? `Remove ${song.title} from favourites`
                        : `Add ${song.title} to favourites`
                    }
                    title={
                      liked
                        ? "Remove from favourites"
                        : "Add to favourites"
                    }
                  >

                    <i
                      className={
                        processing
                          ? "ri-loader-4-line"
                          : liked
                            ? "ri-heart-fill"
                            : "ri-heart-line"
                      }
                    ></i>

                  </button>

                  {/* Play / Pause Button */}

                  <button
                    onClick={() => HandlePlay(song, idx)}
                    className="mood-song-play-button"
                    aria-label={
                      playing
                        ? `Pause ${song.title}`
                        : `Play ${song.title}`
                    }
                  >

                    <i
                      className={
                        playing
                          ? "ri-pause-fill"
                          : "ri-play-fill"
                      }
                    ></i>

                  </button>

                </div>

              </div>

            );

          })

        ) : (

          <div className="mood-song-empty">

            <div className="empty-music-icon">
              <i className="ri-music-2-line"></i>
            </div>

            <h3>No recommendations yet</h3>

            <p>
              Start the camera and detect your expression
              to discover personalized music.
            </p>

          </div>

        )}

      </div>

    </section>
  );
};

export default MoodSongs;
