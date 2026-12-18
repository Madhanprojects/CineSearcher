import React from "react";

import { Modal, Typography } from "neetoui";

export const MovieDetails = ({ movie, setOpenDetails }) => {
  const handleClose = () => {
    setOpenDetails(null);
  };
  console.log(movie);

  return (
    <Modal isOpen={Boolean(movie)} onClose={handleClose}>
      <Modal.Header>
        <Typography id="dialog1Title" style="h2">
          {movie?.Title}
        </Typography>
      </Modal.Header>
      <Modal.Body className="space-y-2">
        <Typography lineHeight="normal" style="body2">
          {movie?.Plot || "No plot summary available."}
        </Typography>
        <Typography style="body3">
          Year: {movie?.Year} | Type: {movie?.Type}
        </Typography>
      </Modal.Body>
    </Modal>
  );
};
