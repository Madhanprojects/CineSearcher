import { t } from "i18next";
import { Search } from "neetoicons";
import { Input } from "neetoui";
import { useStoreMovies } from "stores/useStoreMovies";

import { FilterComponent } from "./FilterComponent";

export const SearchBar = () => {
  const setSearchedValue = useStoreMovies(store => store.setSearchedValue);
  const searchedValue = useStoreMovies(store => store.searchedValue);
  const handleSearch = event => {
    setSearchedValue(event.target.value);
  };

  return (
    <div className="flex">
      <div className="flex-1">
        <Input
          className="w-full"
          placeholder={t("movies.searchPlaceholder")}
          prefix={<Search />}
          value={searchedValue}
          onChange={handleSearch}
        />
      </div>
      <div style={{ width: "20px" }}>
        <FilterComponent />
      </div>
    </div>
  );
};
