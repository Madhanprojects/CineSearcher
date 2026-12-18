import axios from "axios";
import { useStoreMovies } from "stores/useStoreMovies";

const apikey = process.env.REACT_APP_OMDB_API_KEY;
const api = process.env.REACT_APP_OMDB_API;

export const fetchMovie = async search => {
  const { setMoviesList } = useStoreMovies.getState();

  const response = await axios.get(`${api}?apikey=${apikey}&s=${search}`);
  console.log("this is inside the movies Api:", response.data);

  setMoviesList(response.data.Search);

  console.log("setted to Mobies List", response.data.Search);
};
