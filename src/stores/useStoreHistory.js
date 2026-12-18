import { create } from "zustand";

export const useStoreHistory = create(set => ({
  moviesHistory: [],
  setMoviesHistory: movie =>
    set(state => ({ moviesHistory: [movie, ...state.moviesHistory] })),
}));
