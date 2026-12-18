import { Typography } from "neetoui";

console.log("in the Movie Card file");
export const MovieCard = ({ movie }) => (
  <div className="flex flex-col items-center justify-center rounded-lg bg-white p-4 shadow-md">
    <img alt={movie.Title} className="h-auto w-full" src={movie.Poster} />
    <Typography style="h3">{movie.Title}</Typography>
    <Typography style="body2">{movie.Year}</Typography>
  </div>
);
