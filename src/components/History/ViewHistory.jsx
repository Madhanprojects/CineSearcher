import { useEffect, useState } from "react";

import { t } from "i18next";
import { Delete } from "neetoicons";
import { NoData, Typography, Alert, Toastr } from "neetoui";
import { isEmpty } from "ramda";
import { useStoreHistory } from "stores/useStoreHistory";
import { useShallow } from "zustand/shallow";

export const ViewHistory = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { moviesHistory, selectedMovie, clearHistory } = useStoreHistory(
    useShallow(state => ({
      moviesHistory: state.moviesHistory,
      selectedMovie: state.selectedMovie,
      clearHistory: state.clearHistory,
    }))
  );

  const removeMovieFromHistory = useStoreHistory(
    store => store.removeMovieFromHistory
  );

  useEffect(() => {
    if (selectedMovie) {
      document.getElementById(selectedMovie.imdbID)?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [selectedMovie, moviesHistory]);

  const handleConfirmClear = () => {
    if (isEmpty(moviesHistory)) {
      Toastr.error("no movies in the History", { autoClose: 1000 });
    }
    clearHistory();
    setIsOpen(false);
  };

  const handleDeleteElement = movie => removeMovieFromHistory(movie.imdbID);

  return (
    <>
      <div className="flex h-full w-full flex-col p-2">
        <div className="flex items-center justify-between p-4">
          <Typography className="mb-5 border-b border-gray-300 pb-2" style="h1">
            {t("history.title")}
          </Typography>
          <button
            style={{ fontWeight: "bold", color: "red" }}
            onClick={() => setIsOpen(true)}
          >
            {t("history.clearAll")}
          </button>
        </div>
        {isEmpty(moviesHistory) ? (
          <NoData className="w-full" title={t("history.noHistory")} />
        ) : (
          <div className="flex flex-1 flex-col overflow-y-auto">
            {moviesHistory.map(movie => (
              <div
                className="history-item flex flex-row items-center justify-between rounded-md p-4"
                id={movie.imdbID}
                key={movie.imdbID}
                style={{
                  backgroundColor:
                    selectedMovie?.imdbID === movie.imdbID
                      ? "#2f62ff"
                      : "#E4E4F8",
                  color:
                    selectedMovie?.imdbID === movie.imdbID ? "white" : "black",
                }}
              >
                <div> {movie.Title}</div>
                <div>
                  <button onClick={() => handleDeleteElement(movie)}>
                    <Delete />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Alert
        cancelButtonLabel={t("history.clearAlert.cancel")}
        isOpen={isOpen}
        message={t("history.clearAlert.message")}
        size="large"
        submitButtonLabel="Clear"
        title="Clear all the History?"
        onClose={() => setIsOpen(false)}
        onSubmit={handleConfirmClear}
      />
    </>
  );
};
