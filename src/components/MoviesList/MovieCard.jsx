import { fetchMovieDetails } from "apis/movieDetails";
import { Typography, Button } from "neetoui";
import { useStoreHistory } from "stores/useStoreHistory";

console.log("in the Movie Card file");
export const MovieCard = ({ setOpenDetails, movie }) => {
  const setMoviesHistory = useStoreHistory(store => store.setMoviesHistory);
  const handleOnClick = async movie => {
    console.log("Inside MovieCard", movie);
    const movieid = await fetchMovieDetails(movie.Title);
    setOpenDetails(movieid);
    setMoviesHistory(movieid);
  };

  return (
    <div className="flex flex-col items-center justify-center rounded-lg bg-white p-4 shadow-md">
      <img alt={movie.Title} className="h-auto w-full" src={movie.Poster} />
      <Typography className="my-5 font-bold">
        {movie.Title} • {movie.Year}
      </Typography>
      <Button className="view-button" onClick={() => handleOnClick(movie)}>
        View Details
      </Button>
    </div>
  );
};
