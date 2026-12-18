import { useEffect, useState } from "react";

import { fetchMovie } from "apis/movies";
import { SearchBar } from "components/MoviesList/SearchBar";
import { useStoreMovies } from "stores/useStoreMovies";

import { MovieCard } from "./MovieCard";
import { MovieDetails } from "./MovieDetails";

export const MoviesList = () => {
  const [openDetails, setOpenDetails] = useState(null);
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
      <div className="flex flex-row gap-10">
        <div className="my-10 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {moviesList.map(movie => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              setOpenDetails={setOpenDetails}
            />
          ))}
        </div>
        <div>
          {openDetails && (
            <MovieDetails movie={openDetails} setOpenDetails={setOpenDetails} />
          )}
        </div>
      </div>
    </>
  );
};
