import Header from "components/commons/Header";
import { Typography, NoData } from "neetoui";
import { isEmpty } from "ramda";
import { useStoreFavorites } from "stores/useStoreFavorites";

export const Favourites = () => {
  const favoriteMovies = useStoreFavorites(state => state.favoriteMovies);

  return (
    <>
      <Header />
      <Typography style="h1" weight="bold">
        Favorites
      </Typography>
      <div className="favoriteMoviesContainer">
        {isEmpty(favoriteMovies) ? (
          <NoData className="h-full w-full" title="No movies to show" />
        ) : (
          favoriteMovies.map(movie => (
            <div className="favoriteMovieContainer" key={movie.imdbID}>
              <div>{movie.Title}</div>
              <div>IMDB Rating: {movie.imdbRating}/10</div>
            </div>
          ))
        )}
      </div>
    </>
  );
};
