import { useEffect } from "react";

import { NoData, Typography } from "neetoui";
import { isEmpty } from "ramda";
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
    <div className="flex h-full w-full flex-col p-2">
      <Typography className="mb-5 border-b border-gray-300 pb-2" style="h1">
        View History
      </Typography>
      {isEmpty(moviesHistory) ? (
        <NoData className="w-full" title="No recent History" />
      ) : (
        <div className="flex flex-1 flex-col overflow-y-auto">
          {moviesHistory.map(movie => (
            <div
              className="history-item rounded-md p-2"
              id={movie.imdbID}
              key={movie.Title}
              style={{
                backgroundColor:
                  selectedMovie?.imdbID === movie.imdbID
                    ? "#2f62ff"
                    : "#E4E4F8",
                color:
                  selectedMovie?.imdbID === movie.imdbID ? "white" : "black",
              }}
            >
              {movie.Title}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
