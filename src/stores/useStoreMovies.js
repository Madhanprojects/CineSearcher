import { Default_search_para } from "components/MoviesList/constants";
import { create } from "zustand";

export const useStoreMovies = create(set => ({
  searchedValue: "" || Default_search_para,
  moviesList: [],
  totalMovies: 0,
  isLoading: false,
  setIsLoading: input => set(() => ({ isLoading: input })),
  setTotalMovies: input => set(() => ({ totalMovies: input })),
  setSearchedValue: input => set(() => ({ searchedValue: input })),
  setMoviesList: movies => set(() => ({ moviesList: movies })),
}));
