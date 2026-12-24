import { Default_search_para } from "components/Movies/constants";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStoreMovies = create(
  persist(set => ({
    searchedValue: Default_search_para,
    setSearchedValue: input => set(() => ({ searchedValue: input })),
  }))
);
