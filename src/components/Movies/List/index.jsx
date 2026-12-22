import { useState, useEffect } from "react";

import PageLoader from "components/commons/PageLoader";
import { NoData, Pagination } from "neetoui";
import { isEmpty } from "ramda";
import { useHistory } from "react-router-dom";
import { useFetchMovies } from "src/Hooks/reactQuery/useMoviesApi";
import { useStoreMovies } from "stores/useStoreMovies";
import { useShallow } from "zustand/shallow";

import { MovieCard } from "./Card";

import { INITIAL_PAGE } from "../constants";
import { MovieDetails } from "../Details";

export const MoviesList = () => {
  const [openDetails, setOpenDetails] = useState(null);
  const { searchedValue, yearFilter, type } = useStoreMovies(
    useShallow(state => ({
      searchedValue: state.searchedValue,
      yearFilter: state.yearFilter,
      type: state.type,
    }))
  );
  const history = useHistory();
  const [debouncedSearch, setDebouncedSearch] = useState(searchedValue);
  const [page, setPage] = useState(INITIAL_PAGE);

  const moviesParams = {
    s: debouncedSearch || "batman",
    page: Number(page) || 1,
    ...(yearFilter && { y: yearFilter }),
    ...(type && { type }),
  };

  useEffect(() => {
    const searchParams = new URLSearchParams({
      s: debouncedSearch || "batman",
      page: Number(page) || 1,
      ...(yearFilter && { y: yearFilter }),
      ...(type && { type }),
    });
    history.replace({ search: searchParams.toString() });
  }, [history, debouncedSearch, page, type, yearFilter]);

  useEffect(() => {
    const timerRef = setTimeout(() => {
      setDebouncedSearch(searchedValue);
      setPage(INITIAL_PAGE);
    }, 1000);

    return () => clearTimeout(timerRef);
  }, [searchedValue]);

  const handlePageNavigation = nextPage => {
    setPage(nextPage);
  };
  const { data, isFetching } = useFetchMovies(moviesParams);
  console.log(data);
  const moviesList = data?.Search || [];
  const totalMovies = Number(data?.totalResults) || 0;

  return (
    <>
      {isFetching && <PageLoader />}
      <div className="flex min-h-screen flex-row items-stretch gap-5">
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
      <div>
        {openDetails && (
          <MovieDetails movie={openDetails} setOpenDetails={setOpenDetails} />
        )}
      </div>
    </>
  );
};
