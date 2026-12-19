import { useEffect, useState } from "react";

import { fetchMovie } from "apis/movies";
import { ViewHistory } from "components/History/ViewHistory";
import { SearchBar } from "components/MoviesList/SearchBar";
import { Pagination } from "neetoui";
import { useHistory } from "react-router-dom";
import { useStoreMovies } from "stores/useStoreMovies";

import { MovieCard } from "./MovieCard";
import { MovieDetails } from "./MovieDetails";

export const MoviesList = () => {
  const history = useHistory();
  const [openDetails, setOpenDetails] = useState(null);
  const totalMovies = useStoreMovies(store => store.totalMovies);
  const searchedValue = useStoreMovies(state => state.searchedValue);
  const moviesList = useStoreMovies(state => state.moviesList);
  const [page, setPage] = useState(1);

  console.log(totalMovies);
  useEffect(() => {
    history.replace({
      search: `?search_value=${encodeURIComponent(searchedValue)}`,
    });
    setPage(1);
  }, [searchedValue]);

  useEffect(() => {
    const timerRef = setTimeout(() => {
      fetchMovie(searchedValue, page);
    }, 500);

    return () => clearTimeout(timerRef);
  }, [searchedValue, page]);

  const handlePageNavigation = nextPage => {
    setPage(nextPage);
  };

  return (
    <>
      <div className="flex flex-row gap-5">
        <div className="w-2/3">
          <SearchBar />
          <div className="my-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {moviesList.map(movie => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                setOpenDetails={setOpenDetails}
              />
            ))}
          </div>
        </div>
        <div className="w-1/3">
          <ViewHistory />
        </div>
      </div>
      <div>
        {openDetails && (
          <MovieDetails movie={openDetails} setOpenDetails={setOpenDetails} />
        )}
      </div>
      {totalMovies > 10 && (
        <div className="mb-5 self-end">
          <Pagination
            count={totalMovies}
            navigate={handlePageNavigation}
            pageNo={Number(page) || 1}
            pageSize={10}
          />
        </div>
      )}
    </>
  );
};
