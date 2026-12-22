import React from "react";

import PageLoader from "components/commons/PageLoader";
import { t } from "i18next";
import { Rating } from "neetoicons";
import { Modal, Typography, Tag, Tooltip } from "neetoui";
import { useFetchMovieDetails } from "src/Hooks/reactQuery/useMovieDetailsApi";
import { useStoreFavorites } from "stores/useStoreFavorites";
import { useShallow } from "zustand/shallow";

import { Data } from "./Data";

export const MovieDetails = ({ movie, setOpenDetails }) => {
  const { setFavoriteMovies, favoriteMovies } = useStoreFavorites(
    useShallow(state => ({
      setFavoriteMovies: state.setFavoriteMovies,
      favoriteMovies: state.favoriteMovies,
    }))
  );

  const movieDetailsParams = { t: movie.Title };
  const { data, isLoading } = useFetchMovieDetails(movieDetailsParams);
  const handleClose = () => {
    setOpenDetails(null);
  };

  const isFavorite = () =>
    favoriteMovies.some(mov => mov.imdbID.trim() === data.imdbID.trim());

  const handleOnClick = data => {
    setFavoriteMovies(data);
  };

  return (
    <Modal isOpen={Boolean(movie)} size="large" onClose={handleClose}>
      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <PageLoader />
        </div>
      ) : (
        <>
          <Modal.Header>
            <div className="flex items-center">
              <Typography style="h1">
                <strong>{data?.Title}</strong>
              </Typography>
              <Tooltip
                position="right"
                content={
                  isFavorite()
                    ? t("movies.details.removeFromFavourites")
                    : t("movies.details.addToFavourites")
                }
              >
                <button
                  className="ml-2 flex items-center"
                  type="button"
                  onClick={() => handleOnClick(data)}
                >
                  <Rating fill={isFavorite() ? "yellow" : "none"} />
                </button>
              </Tooltip>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {data?.Genre?.split(", ").map(genre => (
                <Tag key={genre} label={genre} style="secondary" />
              ))}
            </div>
          </Modal.Header>
          <Modal.Body className="space-y-2">
            <Data {...{ data }} />
          </Modal.Body>
        </>
      )}
    </Modal>
  );
};
