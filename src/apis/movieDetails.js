import axios from "axios";

const apikey = process.env.REACT_APP_OMDB_API_KEY;
const api = process.env.REACT_APP_OMDB_API;

export const fetchMovieDetails = async title => {
  const response = await axios.get(`${api}?apikey=${apikey}&t=${title}`);
  console.log("searching with the title", response.data);

  return response.data;
};
