import { t } from "i18next";
import { capitalize } from "neetocist";
import { Typography, Button } from "neetoui";
import { useStoreHistory } from "stores/useStoreHistory";

import defaultImage from "../../../assets/image-not-found.avif";

export const MovieCard = ({ setOpenDetails, movie }) => {
  const setSelectedMovie = useStoreHistory(store => store.setSelectedMovie);
  const setMoviesHistory = useStoreHistory(store => store.setMoviesHistory);

  const handleOnClick = movie => {
    setOpenDetails(movie);
    setSelectedMovie(movie);
    setMoviesHistory(movie);
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-lg bg-white p-4 shadow-md">
      <div className="flex flex-col items-center">
        <img
          alt={movie.Title}
          className="h-72 w-full rounded object-cover"
          src={movie.Poster}
          onError={e => {
            e.target.onerror = null;
            e.target.src = defaultImage;
          }}
        />
      </div>
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <Typography className="truncate font-bold" title={movie.Title}>
            {movie.Title}
          </Typography>
          <Typography className="my-3 text-gray-600" style="body1">
            {capitalize(movie.Type)} • {movie.Year}
          </Typography>
        </div>
        <Button
          className="view-button mt-2 w-full justify-center"
          onClick={() => handleOnClick(movie)}
        >
          {t("movies.card.viewDetails")}
        </Button>
      </div>
    </div>
  );
};
