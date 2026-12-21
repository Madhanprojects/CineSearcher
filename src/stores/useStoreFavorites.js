import { create } from "zustand";

export const useStoreFavorites = create(set => ({
  favoriteMovies: [],
  setFavoriteMovies: movie =>
    set(state => {
      if (state.favoriteMovies.some(item => item.imdbID === movie.imdbID)) {
        state.favoriteMovies.splice(state.favoriteMovies.indexOf(movie), 1);

        return { favoriteMovies: [...state.favoriteMovies] };
      }

      return { favoriteMovies: [movie, ...state.favoriteMovies] };
    }),
}));
