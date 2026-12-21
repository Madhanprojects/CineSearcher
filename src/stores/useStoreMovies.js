import { Default_search_para } from "components/MoviesList/constants";
import { create } from "zustand";

export const useStoreMovies = create(set => ({
  searchedValue: "" || Default_search_para,
  setSearchedValue: input => set(() => ({ searchedValue: input })),
}));
