import { useEffect, useState, useRef } from "react";

import { t } from "i18next";
import { Delete } from "neetoicons";
import { NoData, Typography, Alert } from "neetoui";
import { isEmpty } from "ramda";
import { Trans } from "react-i18next";
import { useStoreHistory } from "stores/useStoreHistory";
import { useShallow } from "zustand/shallow";

export const ViewHistory = () => {
  const [isOpen, setIsOpen] = useState(false);
  const alertRef = useRef("");
  const movieToBeDeleted = useRef("");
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

  const handleClick = (alertType, movie) => {
    alertRef.current = alertType;
    if (alertRef.current === "delete") movieToBeDeleted.current = movie;
    setIsOpen(true);
  };

  const handleOnSubmit = movie => {
    if (alertRef.current === "delete") {
      removeMovieFromHistory(movie.imdbID);

      return setIsOpen(false);
    }
    clearHistory();

    return setIsOpen(false);
  };

  return (
    <>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between p-4">
          <Typography className="mb-5 " style="h3" weight="bold">
            {t("history.title")}
          </Typography>
          <button
            disabled={isEmpty(moviesHistory)}
            style={{
              fontWeight: "bold",
              color: isEmpty(moviesHistory) ? "grey" : "red",
              cursor: isEmpty(moviesHistory) ? "not-allowed" : "pointer",
            }}
            onClick={() => handleClick("clear")}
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
                <div className="truncate"> {movie.Title}</div>
                <div>
                  <button onClick={() => handleClick("delete", movie)}>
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
        size="large"
        message={
          alertRef.current === "clear" ? (
            t("history.clearAlert.message")
          ) : (
            <Trans
              components={{ bold: <strong /> }}
              i18nKey="history.deleteAlert.message"
              values={{
                DeleteElementTitle: movieToBeDeleted.current.Title,
              }}
            />
          )
        }
        submitButtonLabel={
          alertRef.current === "clear"
            ? t("history.clearAlert.submit")
            : t("history.deleteAlert.submit")
        }
        title={
          alertRef.current === "clear" ? (
            t("history.clearAlert.title")
          ) : (
            <Trans
              components={{ bold: <strong /> }}
              i18nKey="history.deleteAlert.title"
              values={{
                DeleteElementTitle: movieToBeDeleted.current.Title,
              }}
            />
          )
        }
        onClose={() => setIsOpen(false)}
        onSubmit={() => handleOnSubmit(movieToBeDeleted.current)}
      />
    </>
  );
};
