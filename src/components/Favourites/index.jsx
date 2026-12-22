import Header from "components/commons/Header";
import { Typography } from "neetoui";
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
        {favoriteMovies.map(movie => (
          <div className="favoriteMovieContainer" key={movie.imdbID}>
            <div>{movie.Title}</div>
            <div>IMDB Rating: {movie.imdbRating}/10</div>
          </div>
        ))}
      </div>
    </>
  );
};
