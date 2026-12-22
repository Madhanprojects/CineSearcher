import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStoreHistory = create(
  persist(set => ({
    moviesHistory: [],
    selectedMovie: null,
    clearHistory: () => set({ moviesHistory: [], selectedMovie: null }),
    removeMovieFromHistory: imdbID =>
      set(state => ({
        moviesHistory: state.moviesHistory.filter(
          movie => movie.imdbID !== imdbID
        ),
        selectedMovie:
          state.selectedMovie?.imdbID === imdbID ? null : state.selectedMovie,
      })),
    setSelectedMovie: input => set(() => ({ selectedMovie: input })),
    setMoviesHistory: movie =>
      set(state => {
        if (state.moviesHistory.some(item => item.imdbID === movie.imdbID)) {
          return { moviesHistory: state.moviesHistory };
        }

        return { moviesHistory: [movie, ...state.moviesHistory] };
      }),
  }))
);
