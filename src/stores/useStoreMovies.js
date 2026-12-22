import { Default_search_para } from "components/MoviesList/constants";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStoreMovies = create(
  persist(set => ({
    searchedValue: Default_search_para,
    yearFilter: null,
    typeFilter: { movies: true, series: true },
    type: null,
    setTypeFilter: obj =>
      set(() => ({
        typeFilter: {
          movies: obj.movies,
          series: obj.series,
        },
      })),
    setFilterYear: year => set(() => ({ yearFilter: year })),
    setType: type => set(() => ({ type })),
    setSearchedValue: input => set(() => ({ searchedValue: input })),
  }))
);
