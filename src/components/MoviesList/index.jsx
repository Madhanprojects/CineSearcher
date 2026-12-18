import { useEffect } from "react";

import { fetchMovie } from "apis/movies";
import { SearchBar } from "components/SearchBar";
import { useStoreMovies } from "stores/useStoreMovies";

import { MovieCard } from "./MovieCard";

export const MoviesList = () => {
  const searchedValue = useStoreMovies(state => state.searchedValue);
  const moviesList = useStoreMovies(state => state.moviesList);

  useEffect(() => {
    const timerRef = setTimeout(() => {
      fetchMovie(searchedValue);
    }, 500);

    return () => clearTimeout(timerRef);
  }, [searchedValue]);

  return (
    <>
      <SearchBar />
      <div className="my-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {moviesList.map(movie => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </>
  );
};
