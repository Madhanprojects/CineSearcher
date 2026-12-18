import { Typography, Button } from "neetoui";

console.log("in the Movie Card file");
export const MovieCard = ({ movie }) => (
  <div className="flex flex-col items-center justify-center rounded-lg bg-white p-4 shadow-md">
    <img alt={movie.Title} className="h-auto w-full" src={movie.Poster} />
    <Typography className="my-5 font-bold">
      {movie.Title} • {movie.Year}
    </Typography>
    <Button className="view-button">View Details</Button>
  </div>
);
