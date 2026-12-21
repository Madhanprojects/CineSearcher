import React from "react";

import { Modal, Typography, Tag, Spinner } from "neetoui";
import { useFetchMovieDetails } from "src/Hooks/reactQuery/useMovieDetailsApi";

import defaultImage from "../../assets/image-not-found.avif";

export const MovieDetails = ({ movie, setOpenDetails }) => {
  const movieDetailsParams = { t: movie.Title };
  const { data, isLoading } = useFetchMovieDetails(movieDetailsParams);
  console.log("isLoading: ", isLoading);

  const handleClose = () => {
    setOpenDetails(null);
  };

  return (
    <Modal isOpen={Boolean(movie)} onClose={handleClose}>
      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <Spinner />
        </div>
      ) : (
        <>
          <Modal.Header>
            <Typography id="dialog1Title" style="h1">
              <strong> {data?.Title}</strong>
            </Typography>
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
