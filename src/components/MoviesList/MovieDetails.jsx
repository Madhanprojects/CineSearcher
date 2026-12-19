import React from "react";

import { Modal, Typography, Tag } from "neetoui";

import defaultImage from "../../assets/image-not-found.avif";

export const MovieDetails = ({ movie, setOpenDetails }) => {
  const handleClose = () => {
    setOpenDetails(null);
  };
  console.log(movie);

  return (
    <Modal isOpen={Boolean(movie)} onClose={handleClose}>
      <Modal.Header>
        <Typography id="dialog1Title" style="h1">
          <strong>{movie?.Title}</strong>
        </Typography>
        {movie?.Genre.split(", ").map(genre => (
          <Tag key={genre} label={genre} onClose={() => {}} />
        ))}
      </Modal.Header>
      <Modal.Body className="space-y-2">
        <div className="grid w-full grid-cols-2 gap-4">
          <div className="flex flex-col" style={{ justifyContent: "center" }}>
            <img
              alt={movie.Title}
              className="h-auto w-full"
              src={movie.Poster}
              onError={e => {
                e.target.onerror = null;
                console.log("image not found");
                e.target.src = defaultImage;
              }}
            />
          </div>
          <div>
            <Typography lineHeight="normal" style="body2">
              <strong>plot: </strong>
              {movie?.Plot || "No plot summary available."}
            </Typography>
            <Typography lineHeight="normal" style="body2">
              <strong>Director: </strong>
              {movie?.Director || "No Director information available."}
            </Typography>
            <Typography lineHeight="normal" style="body2">
              <strong>Actors: </strong>
              {movie?.Actors || "No Actors information available."}
            </Typography>
            <Typography lineHeight="normal" style="body2">
              <strong>Box-Office: </strong>
              {movie?.BoxOffice || "No Box office information available."}
            </Typography>
            <Typography lineHeight="normal" style="body2">
              <strong>Year: </strong>Year: {movie?.Year} | Type: {movie?.Type}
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
    </Modal>
  );
};
