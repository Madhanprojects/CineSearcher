import React from "react";

import PageLoader from "components/commons/PageLoader";
import { Rating } from "neetoicons";
import { Modal, Typography, Tag, Tooltip } from "neetoui";
import { useFetchMovieDetails } from "src/Hooks/reactQuery/useMovieDetailsApi";
import { useStoreFavorites } from "stores/useStoreFavorites";

import defaultImage from "../../assets/image-not-found.avif";

export const MovieDetails = ({ movie, setOpenDetails }) => {
  const setFavoriteMovies = useStoreFavorites(state => state.setFavoriteMovies);
  const favoriteMovies = useStoreFavorites(state => state.favoriteMovies);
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
  console.log("favorite Movies:", favoriteMovies);

  return (
    <Modal isOpen={Boolean(movie)} onClose={handleClose}>
      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <PageLoader />
        </div>
      ) : (
        <>
          <Modal.Header>
            <div className="flex items-center">
              <Typography id="dialog1Title" style="h1">
                <strong> {data?.Title}</strong>
              </Typography>
              <div>
                <Tooltip
                  followCursor="horizontal"
                  position="right"
                  content={
                    isFavorite() ? "Remove from favorites" : "add to favorites"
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
            </div>
            {data?.Genre.split(", ").map(genre => (
              <Tag key={genre} label={genre} onClose={() => {}} />
            ))}
          </Modal.Header>
          <Modal.Body className="space-y-2">
            <div className="grid w-full grid-cols-2 gap-4">
              <div
                className="flex flex-col"
                style={{ justifyContent: "center" }}
              >
                <img
                  alt={data.Title}
                  className="h-auto w-full"
                  src={data.Poster}
                  onError={e => {
                    e.target.onerror = null;
                    e.target.src = defaultImage;
                  }}
                />
              </div>
              <div>
                <Typography lineHeight="normal" style="body2">
                  {data?.Plot || "No plot summary available."}
                </Typography>
                <Typography lineHeight="normal" style="body2">
                  <strong>Director: </strong>
                  {data?.Director || "No Director information available."}
                </Typography>
                <Typography lineHeight="normal" style="body2">
                  <strong>Actors: </strong>
                  {data?.Actors || "No Actors information available."}
                </Typography>
                <Typography lineHeight="normal" style="body2">
                  <strong>Box-Office: </strong>
                  {data?.BoxOffice || "No Box office information available."}
                </Typography>
                <Typography lineHeight="normal" style="body2">
                  <strong>Year: </strong>Year: {movie?.Year} | Type:{" "}
                  {movie?.Type}
                </Typography>
                <Typography lineHeight="normal" style="body2">
                  <strong>Runtime: </strong>
                  {movie?.Runtime || "No Runtime information available."}
                </Typography>
                <Typography lineHeight="normal" style="body2">
                  <strong>Language: </strong>
                  {movie?.Language || "No Language information available."}
                </Typography>
                <Typography lineHeight="normal" style="body2">
                  <strong>Rated: </strong>
                  {movie?.Rated || "No Ratings available."}
                </Typography>
              </div>
            </div>
          </Modal.Body>
        </>
      )}
    </Modal>
  );
};
