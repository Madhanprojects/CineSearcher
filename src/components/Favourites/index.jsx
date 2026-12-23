import Header from "components/commons/Header";
import { t } from "i18next";
import { NoData, Typography } from "neetoui";
import { isEmpty } from "ramda";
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
            <div className="favoriteMovieContainer" key={movie.imdbID}>
              <Typography style="h4" weight="bold">
                {movie.Title}
              </Typography>
              <Typography style="body1">
                {movie.imdbRating !== "N/A"
                  ? t("favourites.imdbRating", { rating: movie.imdbRating })
                  : t("favourites.ratingNotAvailable")}
              </Typography>
            </div>
          ))
        )}
      </div>
    </>
  );
};
