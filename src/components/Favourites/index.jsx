import Header from "components/commons/Header";
import { t } from "i18next";
import { NoData } from "neetoui";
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
            className="h-full w-full"
            title={t("common.noMoviesToShow")}
          />
        ) : (
          favoriteMovies.map(movie => (
            <div className="favoriteMovieContainer" key={movie.imdbID}>
              <div>{movie.Title}</div>
              <div>
                {t("favourites.imdbRating", { rating: movie.imdbRating })}
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};
