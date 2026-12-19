import { useEffect, useState } from "react";

import { fetchMovie } from "apis/moviesApi";
import PageLoader from "components/commons/PageLoader";
import { ViewHistory } from "components/History/ViewHistory";
import { SearchBar } from "components/MoviesList/SearchBar";
import { Toastr, NoData, Pagination } from "neetoui";
import { isEmpty } from "ramda";
import { useHistory } from "react-router-dom";
import { useStoreMovies } from "stores/useStoreMovies";

import { MovieCard } from "./MovieCard";
import { MovieDetails } from "./MovieDetails";

export const MoviesList = () => {
  const history = useHistory();
  const [openDetails, setOpenDetails] = useState(null);
  const [page, setPage] = useState(1);

  const isLoading = useStoreMovies(store => store.isLoading);
  const totalMovies = useStoreMovies(store => store.totalMovies);
  const searchedValue = useStoreMovies(state => state.searchedValue);
  const moviesList = useStoreMovies(state => state.moviesList);

  useEffect(() => {
    if (searchedValue === "") Toastr.error("No Results Found");
    history.replace({
      search: `?search_value=${encodeURIComponent(searchedValue)}`,
    });
    setPage(1);
  }, [searchedValue, history]);

  useEffect(() => {
    const timerRef = setTimeout(() => {
      fetchMovie(searchedValue, page);
    }, 1000);

    return () => clearTimeout(timerRef);
  }, [searchedValue, page]);

  const handlePageNavigation = nextPage => {
    setPage(nextPage);
  };
  if (isLoading) return <PageLoader />;

  return (
    <>
      <div className="flex min-h-screen flex-row items-stretch gap-5">
        <div className="w-2/3">
          <SearchBar />
          {isEmpty(moviesList) ? (
            <NoData className="h-full w-full" title="No movies to show" />
          ) : (
            <div className="my-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {moviesList.map(movie => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  setOpenDetails={setOpenDetails}
                />
              ))}
            </div>
          )}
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
