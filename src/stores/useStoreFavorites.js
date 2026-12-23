import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStoreFavorites = create(
  persist(set => ({
    favoriteMovies: [],
    setFavoriteMovies: movie =>
      set(state => {
        if (state.favoriteMovies.some(item => item.imdbID === movie.imdbID)) {
          return {
            favoriteMovies: state.favoriteMovies.filter(
              item => item.imdbID !== movie.imdbID
            ),
          };
        }

        return { favoriteMovies: [movie, ...state.favoriteMovies] };
      }),
  }))
);
