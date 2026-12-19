import { useEffect } from "react";

import { Typography } from "neetoui";
import { useStoreHistory } from "stores/useStoreHistory";

export const ViewHistory = () => {
  const moviesHistory = useStoreHistory(store => store.moviesHistory);
  const selectedMovie = useStoreHistory(store => store.selectedMovie);
  useEffect(() => {
    if (selectedMovie) {
      document.getElementById(selectedMovie.imdbID)?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [selectedMovie, moviesHistory]);

  return (
    <div className="w-full p-2">
      <Typography className="mb-5 border-b border-gray-300 pb-2" style="h1">
        View History
      </Typography>
      <div className="flex h-64 flex-col  overflow-y-auto">
        {moviesHistory.map(movie => (
          <div
            id={movie.imdbID}
            key={movie.Title}
            className={`history-item rounded-md p-2 ${
              selectedMovie?.imdbID === movie.imdbID
                ? "bg-blue-600 text-white"
                : "bg-lightblue text-black"
            }`}
          >
            {movie.Title}
          </div>
        ))}
      </div>
    </div>
  );
};
