import axios from "axios";
import { Toastr } from "neetoui";
import { useStoreMovies } from "stores/useStoreMovies";

const apikey = process.env.REACT_APP_OMDB_API_KEY;
const api = process.env.REACT_APP_OMDB_API;

export const fetchMovie = async (search, page) => {
  const { setMoviesList, setTotalMovies, setIsLoading } =
    useStoreMovies.getState();
  setIsLoading(true);
  try {
    const response = await axios.get(
      `${api}?apikey=${apikey}&s=${search}&page=${page}`
    );
    setMoviesList(response.data.Search ?? []);
    setTotalMovies(response.data.totalResults ?? []);

    if (!response.data.Search) {
      Toastr.error("No Results Found", {
        autoClose: 1000,
      });
    }

    if (response.data.totalResults > 1000) {
      Toastr.error("warning: Too many results", {
        autoClose: 1000,
      });
    }
  } finally {
    setIsLoading(false);
  }
};
