import axios from "../APi/axiosConfig";

const Addtofav = async (payload) => {
  return await axios.post("/fav-songs/add", payload);
};

const Removetofav = async (payload) => {
  return await axios.delete("/fav-songs/remove", {
    data: payload
  });
};

const Getfav = async () => {
  return await axios.get("/fav-songs/all");
};

export { Addtofav, Removetofav, Getfav };
