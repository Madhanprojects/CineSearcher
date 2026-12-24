import { useState, useEffect, useMemo, useRef } from "react";

import PageLoader from "components/commons/PageLoader";
import { t } from "i18next";
import { NoData, Pagination } from "neetoui";
import { isEmpty } from "ramda";
import { useHistory, useLocation } from "react-router-dom";
import { useFetchMovies } from "src/Hooks/reactQuery/useMoviesApi";
import useDebounce from "src/Hooks/useDebounce";
import { useStoreMovies } from "stores/useStoreMovies";
import { useShallow } from "zustand/shallow";

import { MovieCard } from "./Card";

import { INITIAL_PAGE } from "../constants";
import { MovieDetails } from "../Details";

export const MoviesList = () => {
  const [openDetails, setOpenDetails] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const skipInitialReset = useRef(true);

  const location = useLocation();
  const history = useHistory();

  const {
    searchedValue,
    yearFilter,
    type,
    page,
    setPage,
    setSearchedValue,
    setFilterYear,
    setType,
  } = useStoreMovies(
    useShallow(state => ({
      searchedValue: state.searchedValue,
      yearFilter: state.yearFilter,
      type: state.type,
      page: state.page,
      setPage: state.setPage,
      setSearchedValue: state.setSearchedValue,
      setFilterYear: state.setFilterYear,
      setType: state.setType,
    }))
  );

  const debouncedSearch = useDebounce(searchedValue);

  const moviesParams = useMemo(
    () => ({
      ...(debouncedSearch && { s: debouncedSearch }),
      ...(debouncedSearch && { page: Number(page) || 1 }),
      ...(yearFilter && { y: yearFilter }),
      ...(type && { type }),
    }),
    [debouncedSearch, page, yearFilter, type]
  );

  useEffect(() => {
    const params = new URLSearchParams(location.search);

    setSearchedValue(params.get("s") || "");
    setPage(Number(params.get("page")) || INITIAL_PAGE);
    setFilterYear(params.get("y") || "");
    setType(params.get("type") || "");
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (!isInitialized) return;

    if (skipInitialReset.current) {
      skipInitialReset.current = false;

      return;
    }

    setPage(INITIAL_PAGE);
  }, [searchedValue, yearFilter, type]);

  useEffect(() => {
    if (!isInitialized || debouncedSearch !== searchedValue) return;

    const searchParams = new URLSearchParams(moviesParams);

    history.replace({
      search: searchParams.toString(),
    });
  }, [history, moviesParams, isInitialized, debouncedSearch, searchedValue]);

  const handlePageNavigation = nextPage => {
    setPage(nextPage);
  };
  const { data, isFetching } = useFetchMovies(moviesParams);
  const moviesList = data?.Search || [];
  const totalMovies = Number(data?.totalResults) || 0;

  return (
    <>
      <div className="flex min-h-screen flex-row items-start gap-5">
        {isFetching && <PageLoader />}
        {isEmpty(moviesList) && !isFetching ? (
          <NoData
            className="m-40 h-full w-full"
            title={t("common.noMoviesToShow")}
          />
        ) : (
          !isFetching && (
            <div className="my-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {moviesList.map(movie => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  setOpenDetails={setOpenDetails}
                />
              ))}
            </div>
          )
        )}
      </div>
      {totalMovies > 10 && (
        <div className="fixed bottom-0 left-0 right-0 flex justify-start bg-white p-4 shadow-md">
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
