import { useEffect, useState } from "react";

import { Filter } from "neetoicons";
import { Dropdown, Input, Label, Checkbox, Toastr } from "neetoui";
import { useStoreMovies } from "stores/useStoreMovies";

export const FilterComponent = () => {
  const setType = useStoreMovies(state => state.setType);
  const setFilterYear = useStoreMovies(state => state.setFilterYear);
  const yearFilter = useStoreMovies(state => state.yearFilter);
  const setTypeFilter = useStoreMovies(state => state.setTypeFilter);
  const typeFilter = useStoreMovies(state => state.typeFilter);

  const [year, setYear] = useState(yearFilter);
  const { Menu, Divider } = Dropdown;

  useEffect(() => {
    const timerRef = setTimeout(() => {
      if (typeFilter.movies && typeFilter.series) setType(null);

      if (!(year === "" || year !== 0 || (year >= 1888 && year <= 2026))) {
        Toastr.error("Invalid Year Input", { autoClose: 1000 });
        setYear("");
      }

      if (!(typeFilter.movies && typeFilter.series)) {
        return setType(typeFilter.movies ? "movie" : "series");
      }

      return setFilterYear(year);
    }, 1000);

    return () => clearTimeout(timerRef);
  }, [typeFilter.movies, typeFilter.series, year]);

  const handleFilterYear = event => {
    const inputYear = Number(event.target.value);

    return setYear(inputYear);
  };

  const handleCheckbox = inputType => {
    const other = inputType === "movies" ? "series" : "movies";
    if (typeFilter[inputType] && !typeFilter[other]) return typeFilter;

    return setTypeFilter({
      ...typeFilter,
      [inputType]: !typeFilter[inputType],
    });
  };

  return (
    <Dropdown buttonStyle="text" closeOnSelect={false} icon={Filter}>
      <Menu className="align-center flex w-80 max-w-none flex-col p-4">
        <div
          style={{
            width: "100%",
            padding: "16px",
            boxSizing: "border-box",
          }}
        >
          <Label htmlFor="filter-year">Year:</Label>
          <Input
            className="m-5"
            id="filter-year"
            max={2026}
            min={1900}
            placeholder="Enter a Year"
            type="number"
            value={year}
            onChange={handleFilterYear}
          />
        </div>
        <Divider />
        <div>
          <Label className="m-4">Type:</Label>
          <div className="flex items-center">
            <div className="m-4 flex gap-4">
              <Label htmlFor="movies">movies</Label>
              <Checkbox
                checked={typeFilter.movies}
                id="movies"
                onChange={() => handleCheckbox("movies")}
              />
            </div>
            <div className="m-4 flex gap-4">
              <Label htmlFor="series">series</Label>
              <Checkbox
                checked={typeFilter.series}
                id="series"
                onChange={() => handleCheckbox("series")}
              />
            </div>
          </div>
        </div>
      </Menu>
    </Dropdown>
  );
};
