import Header from "components/commons/Header";
import { t } from "i18next";
import { NoData, Typography } from "neetoui";
import { isEmpty } from "ramda";
import { Trans } from "react-i18next";
import { useStoreFavorites } from "stores/useStoreFavorites";

export const Favourites = () => {
  const favoriteMovies = useStoreFavorites(state => state.favoriteMovies);

  return (
    <>
      <Header />
      <div className="favoriteMoviesContainer">
        {isEmpty(favoriteMovies) ? (
          <NoData
            className="mt-40 h-full w-full font-bold"
            title={t("common.noMoviesToShow")}
          />
        ) : (
          favoriteMovies.map(movie => (
            <div
              className="favoriteMovieContainer rounded-lg border border-gray-300 bg-white shadow-md"
              key={movie.imdbID}
            >
              <Typography className="truncate" style="h4" weight="bold">
                {movie.Title}
              </Typography>
              <Typography
                className="whitespace-nowrap text-gray-400"
                style="body1"
              >
                {movie.imdbRating !== "N/A" ? (
                  <Trans
                    components={{ bold: <strong /> }}
                    i18nKey="favourites.imdbRating"
                    values={{ rating: movie.imdbRating }}
                  />
                ) : (
                  t("favourites.ratingNotAvailable")
                )}
              </Typography>
            </div>
          ))
        )}
      </div>
    </>
  );
};
