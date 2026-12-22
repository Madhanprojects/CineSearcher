import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStoreHistory = create(
  persist(set => ({
    moviesHistory: [],
    selectedMovie: null,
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
