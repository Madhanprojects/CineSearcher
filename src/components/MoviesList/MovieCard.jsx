import { fetchMovieDetails } from "apis/movieDetailsApi";
import { Typography, Button } from "neetoui";
import { useStoreHistory } from "stores/useStoreHistory";

import defaultImage from "../../assets/image-not-found.avif";

console.log("in the Movie Card file");
export const MovieCard = ({ setOpenDetails, movie }) => {
  const setSelectedMovie = useStoreHistory(store => store.setSelectedMovie);
  const setMoviesHistory = useStoreHistory(store => store.setMoviesHistory);
  const handleOnClick = async movie => {
    console.log("Inside MovieCard", movie);
    const movieid = await fetchMovieDetails(movie.Title);
    setOpenDetails(movieid);
    setMoviesHistory(movieid);
    setSelectedMovie(movieid);
  };

  return (
    <div className="flex flex-col justify-center rounded-lg bg-white p-4 shadow-md">
      <div>
        <img
          alt={movie.Title}
          className="h-auto w-full"
          src={movie.Poster}
          onError={e => {
            e.target.onerror = null;
            console.log("image not found");
            e.target.src = defaultImage;
          }}
        />
      </div>
      <div>
        <Typography className="mt- -2 my-5 font-bold">{movie.Title}</Typography>
        <Typography className="my-5">
          {movie.Type} • {movie.Year}
        </Typography>
        <Button className="view-button" onClick={() => handleOnClick(movie)}>
          View Details
        </Button>
      </div>
    </div>
  );
};
