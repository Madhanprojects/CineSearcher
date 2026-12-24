import { t } from "i18next";
import { Search } from "neetoicons";
import { Input } from "neetoui";
import { useQueryParams, StringParam, withDefault } from "use-query-params";

import { FilterComponent } from "./FilterComponent";

export const SearchBar = () => {
  const [query, setQuery] = useQueryParams({
    s: withDefault(StringParam, ""),
  });

  const handleSearch = event => {
    setQuery({ s: event.target.value, page: 1 }, "replaceIn");
  };

  return (
    <div className="flex">
      <div className="flex-1">
        <Input
          className="w-full"
          placeholder={t("movies.searchPlaceholder")}
          prefix={<Search />}
          value={query.s}
          onChange={handleSearch}
        />
      </div>
      <div style={{ width: "20px" }}>
        <FilterComponent />
      </div>
    </div>
  );
};
