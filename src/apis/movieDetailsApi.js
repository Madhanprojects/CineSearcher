import axios from "axios";
import { useStoreMovies } from "stores/useStoreMovies";

const apikey = process.env.REACT_APP_OMDB_API_KEY;
const api = process.env.REACT_APP_OMDB_API;

export const fetchMovieDetails = async title => {
  const { setIsLoading } = useStoreMovies.getState();
  setIsLoading(true);
  const response = await axios.get(`${api}?apikey=${apikey}&t=${title}`);
  setIsLoading(false);
  console.log("searching with the title", response.data);

  return response.data;
};
