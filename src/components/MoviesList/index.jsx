import { useEffect, useState } from "react";

import Header from "components/commons/Header";
import PageLoader from "components/commons/PageLoader";
import { ViewHistory } from "components/History/ViewHistory";
import { SearchBar } from "components/MoviesList/SearchBar";
import { NoData, Pagination } from "neetoui";
import { isEmpty } from "ramda";
import { useHistory } from "react-router-dom";
import { useFetchMovies } from "src/Hooks/reactQuery/useMoviesApi";
import { useStoreMovies } from "stores/useStoreMovies";

import { FilterComponent } from "./FilterComponent";
import { MovieCard } from "./MovieCard";
import { MovieDetails } from "./MovieDetails";

export const MoviesList = () => {
  const history = useHistory();
  const [openDetails, setOpenDetails] = useState(null);
  const [page, setPage] = useState(1);
  const searchedValue = useStoreMovies(state => state.searchedValue);

  const [debouncedSearch, setDebouncedSearch] = useState(searchedValue);

  const yearFilter = useStoreMovies(state => state.yearFilter);
  const type = useStoreMovies(state => state.type);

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

  const { data, isFetching } = useFetchMovies(moviesParams);

  const moviesList = data?.Search || [];
  const totalMovies = Number(data?.totalResults) || 0;

  useEffect(() => {
    const timerRef = setTimeout(() => {
      setDebouncedSearch(searchedValue);
      setPage(1);
    }, 1000);

    return () => clearTimeout(timerRef);
  }, [searchedValue]);

  const handlePageNavigation = nextPage => {
    setPage(nextPage);
  };

  return (
    <>
      <Header />
      <div className="flex min-h-screen flex-row items-stretch gap-5">
        <div className="w-2/3">
          <div className="flex">
            <div className="flex-1">
              <SearchBar value={debouncedSearch} />
            </div>
            <div style={{ width: "20px" }}>
              <FilterComponent />
            </div>
          </div>
          {isEmpty(moviesList) && (
            <NoData className="h-full w-full" title="No movies to show" />
          )}
          {isFetching ? (
            <PageLoader />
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
