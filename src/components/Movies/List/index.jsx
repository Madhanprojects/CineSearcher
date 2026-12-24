import { useState, useMemo, useEffect } from "react";

import PageLoader from "components/commons/PageLoader";
import { t } from "i18next";
import { NoData, Pagination } from "neetoui";
import { isEmpty } from "ramda";
import { useFetchMovies } from "src/Hooks/reactQuery/useMoviesApi";
import useDebounce from "src/Hooks/useDebounce";
import {
  useQueryParams,
  StringParam,
  NumberParam,
  withDefault,
} from "use-query-params";

import { MovieCard } from "./Card";

import { INITIAL_PAGE, Default_search_para } from "../constants";
import { MovieDetails } from "../Details";

export const MoviesList = () => {
  const [openDetails, setOpenDetails] = useState(null);
  const [query, setQuery] = useQueryParams({
    s: withDefault(StringParam, Default_search_para),
    page: withDefault(NumberParam, INITIAL_PAGE),
    y: StringParam,
    type: StringParam,
  });

  const { s: searchedValue, page, y: yearFilter, type } = query;

  const debouncedSearch = useDebounce(searchedValue);

  const moviesParams = useMemo(
    () => ({
      ...(debouncedSearch && { s: debouncedSearch }),
      ...(debouncedSearch && { page }),
      ...(yearFilter && { y: yearFilter }),
      ...(type && { type }),
    }),
    [debouncedSearch, page, yearFilter, type]
  );

  const handlePageNavigation = nextPage => {
    setQuery({ page: nextPage }, "replaceIn");
  };

  const { data, isFetching } = useFetchMovies(moviesParams);

  const moviesList = data?.Search || [];
  const totalMovies = Number(data?.totalResults) || 0;

  useEffect(() => {
    if (isFetching) return;

    if (!data?.totalResults || data?.Response === "False") {
      setQuery({ page: INITIAL_PAGE }, "replaceIn");

      return;
    }

    const totalPages = Math.ceil(Number(data.totalResults) / 10);

    if (page > totalPages) {
      setQuery({ page: INITIAL_PAGE }, "replaceIn");
    }
  }, [page, data, isFetching, setQuery]);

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
            pageNo={page}
            pageSize={10}
          />
        </div>
      )}
      {openDetails && (
        <MovieDetails movie={openDetails} setOpenDetails={setOpenDetails} />
      )}
    </>
  );
};
