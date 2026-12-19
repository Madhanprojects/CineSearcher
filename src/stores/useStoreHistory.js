import { create } from "zustand";

export const useStoreHistory = create(set => ({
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
}));
