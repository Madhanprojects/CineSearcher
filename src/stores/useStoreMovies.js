import { Default_search_para, INITIAL_PAGE } from "components/Movies/constants";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStoreMovies = create(
  persist(set => ({
    searchedValue: Default_search_para,
    yearFilter: null,
    typeFilter: { movies: true, series: true },
    type: null,
    page: INITIAL_PAGE,
    setPage: page => set(() => ({ ...{ page } })),
    setTypeFilter: obj =>
      set(() => ({
        typeFilter: {
          movies: obj.movies,
          series: obj.series,
        },
      })),
    setFilterYear: year => set(() => ({ yearFilter: year })),
    setType: type =>
      set(() => ({
        type,
        page: INITIAL_PAGE,
      })),
    setSearchedValue: input => set(() => ({ searchedValue: input })),
  }))
);
