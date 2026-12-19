
import {
  createContext,
  useRef,
  useState,
  useEffect,
  useCallback
} from "react";

import { Getfav } from "./store/songAction";

export const songcontext = createContext(null);

const Wrapper = ({ children }) => {

  const [Songs, setSongs] = useState([]);

  const [playlists, setPlaylists] = useState([]);

  const [currentPlaylistSongs, setCurrentPlaylistSongs] = useState([]);

  const [currentIndex, setCurrentIndex] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  const [userData, setuserData] = useState(() => {
    const savedUser = localStorage.getItem("userData");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Global favourite song IDs
  const [favSongIds, setFavSongIds] = useState([]);

  const [favLoading, setFavLoading] = useState(true);

  // Fetch favourites from backend
  const fetchFavourites = useCallback(async () => {
    try {
      const response = await Getfav();

      if (response.data.success) {
        const ids = [];

        response.data.favSongs.forEach((collection) => {
          (collection.song || []).forEach((song) => {
            const id =
              typeof song === "object"
                ? song?._id
                : song;

            if (id) {
              ids.push(id.toString());
            }
          });
        });

        setFavSongIds([...new Set(ids)]);
      }
    } catch (error) {
      console.error("Favourite fetch error:", error);
    } finally {
      setFavLoading(false);
    }
  }, []);

  // useEffect(() => {
  //   fetchFavourites();
  // }, [fetchFavourites]);

  // Check favourite status
  const isFavourite = (songId) => {
    return favSongIds.includes(songId?.toString());
  };

  return (
    <songcontext.Provider
      value={{
        userData,
        setuserData,

        Songs,
        setSongs,

        playlists,
        setPlaylists,

        currentPlaylistSongs,
        setCurrentPlaylistSongs,

        currentIndex,
        setCurrentIndex,

        isPlaying,
        setIsPlaying,

        audioRef,

        // Favourite states
        favSongIds,
        setFavSongIds,
        favLoading,
        fetchFavourites,
        isFavourite
      }}
    >
      {children}
    </songcontext.Provider>
  );
};

export default Wrapper;
