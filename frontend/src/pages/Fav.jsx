
import { useContext, useState } from "react";
import { songcontext } from "../Wrapper";
import {
  Addtofav,
  Removetofav
} from "../store/songAction";
import { toast } from "react-toastify";

const moods = [
  {
    id: "happy",
    title: "Feel-good moments",
    subtitle: "A little sunshine for your day",
    icon: "ri-emotion-happy-line",
    tag: "BRIGHT"
  },
  {
    id: "sad",
    title: "For the quiet hours",
    subtitle: "Let the music sit with you",
    icon: "ri-emotion-unhappy-line",
    tag: "SOFT"
  },
  {
    id: "angry",
    title: "Let it out",
    subtitle: "Big feelings, bigger sound",
    icon: "ri-fire-line",
    tag: "INTENSE"
  },
  {
    id: "romantic",
    title: "Love, on repeat",
    subtitle: "A soundtrack for closeness",
    icon: "ri-heart-3-line",
    tag: "WARM"
  },
  {
    id: "relaxed",
    title: "Find your stillness",
    subtitle: "Slow down and breathe",
    icon: "ri-moon-clear-line",
    tag: "CALM"
  },
  {
    id: "energetic",
    title: "Full volume",
    subtitle: "For when you are ready to move",
    icon: "ri-flashlight-line",
    tag: "ENERGY"
  }
];

const getSongId = (song) => {
  return song?._id?.toString() || song?.id?.toString();
};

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

export default function Fav() {
  const context = useContext(songcontext) || {};

  const {
    Songs = [],
    currentPlaylistSongs = [],
    setCurrentPlaylistSongs,
    currentIndex,
    setCurrentIndex,
    isPlaying,
    setIsPlaying,
    favSongIds = [],
    setFavSongIds
  } = context;

  const [actionSong, setActionSong] = useState(null);

  // Check favourite using global Wrapper state
  const isFavourite = (song) => {
    const songId = getSongId(song);
    return favSongIds.includes(songId);
  };

  // Add favourite
  const handleAddFavourite = async (song) => {
    const songId = getSongId(song);
    const mood = normalizeMood(song.mood);

    if (!songId || !mood) {
      toast.error("Song ID or mood is missing");
      return;
    }

    if (actionSong) return;

    try {
      setActionSong(songId);

      const response = await Addtofav({
        songId,
        mood
      });

      if (response.data.success) {
        setFavSongIds((prev) =>
          prev.includes(songId) ? prev : [...prev, songId]
        );

        toast.success("Added to favourites");
      }
    } catch (error) {
      console.error("Add favourite error:", error);

      toast.error(
        error.response?.data?.message ||
        "Unable to add favourite"
      );
    } finally {
      setActionSong(null);
    }
  };

  // Remove favourite
  const handleRemoveFavourite = async (song) => {
    const songId = getSongId(song);
    const mood = normalizeMood(song.mood);

    if (!songId || !mood) {
      toast.error("Song ID or mood is missing");
      return;
    }

    if (actionSong) return;

    try {
      setActionSong(songId);

      const response = await Removetofav({
        songId,
        mood
      });

      if (response.data.success) {
        setFavSongIds((prev) =>
          prev.filter((id) => id !== songId)
        );

        toast.success("Removed from favourites");
      }
    } catch (error) {
      console.error("Remove favourite error:", error);

      toast.error(
        error.response?.data?.message ||
        "Unable to remove favourite"
      );
    } finally {
      setActionSong(null);
    }
  };

  // Play / Pause
  const handlePlay = (song) => {
    const songId = getSongId(song);

    const index = Songs.findIndex(
      (item) => getSongId(item) === songId
    );

    if (index === -1) {
      toast.error("Song not found");
      return;
    }

    const currentSong = currentPlaylistSongs[currentIndex];

    if (
      currentSong &&
      getSongId(currentSong) === songId &&
      isPlaying
    ) {
      setIsPlaying(false);
      return;
    }

    setCurrentPlaylistSongs(Songs);
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  return (
    <main className="mood-collection-section page-shell">

      <header className="mood-collection-header page-heading">
        <div>
          <span className="section-kicker">
            MADE FOR YOUR MOMENTS
          </span>

          <h1>
            Music for every <em>mood.</em>
          </h1>

          <p>
            Whatever the day feels like, there is a track for it.
          </p>
        </div>
      </header>

      <div className="mood-collection-container">

        {moods.map((mood, mi) => {

          const list = Songs.filter(
            (song) => normalizeMood(song.mood) === mood.id
          );

          return (
            <section
              className="mood-collection-row"
              key={mood.id}
            >

              <div className="mood-row-heading">

                <div className="mood-row-title">

                  <div className={`mood-row-icon mood-tone-${mi}`}>
                    <i className={mood.icon} />
                  </div>

                  <div>
                    <span className="mood-row-tag">
                      {mood.tag} MOOD
                    </span>

                    <h2>{mood.title}</h2>

                    <p>{mood.subtitle}</p>
                  </div>

                </div>

                <span className="mood-track-count">
                  {String(list.length).padStart(2, "0")} tracks
                </span>

              </div>

              {list.length > 0 ? (

                <div className="mood-song-slider">

                  {list.map((song) => {

                    const songId = getSongId(song);

                    const favourite = isFavourite(song);

                    const songIndex = Songs.findIndex(
                      (item) => getSongId(item) === songId
                    );

                    const currentSong =
                      currentPlaylistSongs[currentIndex];

                    const isSongPlaying =
                      getSongId(currentSong) === songId && isPlaying;

                    const isActionLoading =
                      actionSong === songId;

                    return (
                      <article
                        className="mood-collection-card"
                        key={songId}
                      >

                        <div className="mood-card-image-wrapper">

                          <img
                            src={
                              song.image ||
                              song.coverImage ||
                              "/default-cover.png"
                            }
                            alt={song.title || "Song cover"}
                            className="mood-card-image"
                          />

                          <span className="mood-card-art-icon">
                            <i className={mood.icon} />
                          </span>

                          <button
                            className="mood-card-play"
                            onClick={() => handlePlay(song)}
                            aria-label={
                              isSongPlaying ? "Pause song" : "Play song"
                            }
                          >
                            <i
                              className={
                                isSongPlaying
                                  ? "ri-pause-fill"
                                  : "ri-play-fill"
                              }
                            />
                          </button>

                        </div>

                        <div className="mood-card-info">

                          <h3>{song.title}</h3>

                          <p>
                            {song.artist || "Unknown artist"}
                          </p>

                          <button
                            type="button"
                            className={`fav-action-btn ${
                              favourite ? "is-favourite" : ""
                            }`}
                            disabled={
                              isActionLoading || Boolean(actionSong)
                            }
                            onClick={() =>
                              favourite
                                ? handleRemoveFavourite(song)
                                : handleAddFavourite(song)
                            }
                          >

                            {isActionLoading ? (
                              <>
                                <i className="ri-loader-4-line" />
                                Please wait...
                              </>
                            ) : favourite ? (
                              <>
                                <i className="ri-heart-fill" />
                                Remove Favourite
                              </>
                            ) : (
                              <>
                                <i className="ri-heart-line" />
                                Add to Favourite
                              </>
                            )}

                          </button>

                        </div>

                      </article>
                    );
                  })}

                </div>

              ) : (

                <div className="mood-empty-row">
                  <i className="ri-sound-module-line" />
                  <span>
                    No tracks in this mood yet. Add one through Upload.
                  </span>
                </div>

              )}

            </section>
          );
        })}

      </div>

    </main>
  );
}
