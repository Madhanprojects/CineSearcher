import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStoreFavorites = create(
  persist(set => ({
    favoriteMovies: [],
    setFavoriteMovies: movie =>
      set(state => {
        if (state.favoriteMovies.some(item => item.imdbID === movie.imdbID)) {
          state.favoriteMovies.splice(state.favoriteMovies.indexOf(movie), 1);

          return { favoriteMovies: [...state.favoriteMovies] };
        }

        return { favoriteMovies: [movie, ...state.favoriteMovies] };
      }),
  }))
);
