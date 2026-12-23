import { useEffect, useState } from "react";

import { t } from "i18next";
import { Filter, Close } from "neetoicons";
import { Dropdown, Input, Label, Checkbox } from "neetoui";
import { useStoreMovies } from "stores/useStoreMovies";
import { useShallow } from "zustand/shallow";

import { CHECKOUT_FORM_VALIDATION_SCHEMA } from "./constants";

export const FilterComponent = () => {
  const { setType, setFilterYear, yearFilter, setTypeFilter, typeFilter } =
    useStoreMovies(
      useShallow(state => ({
        setType: state.setType,
        setFilterYear: state.setFilterYear,
        yearFilter: state.yearFilter,
        setTypeFilter: state.setTypeFilter,
        typeFilter: state.typeFilter,
      }))
    );

  const [year, setYear] = useState(yearFilter);
  const [yearError, setYearError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [typeError, setTypeError] = useState("");

  const { Menu, Divider } = Dropdown;

  const handleClose = () => {
    setType(null);
    setFilterYear(null);
    setYear("");
    setTypeFilter({ movies: true, series: true });
    setIsOpen(false);
  };

  useEffect(() => {
    const timerRef = setTimeout(() => {
      if (typeFilter.movies && typeFilter.series) setType(null);

      if (!(typeFilter.movies && typeFilter.series)) {
        setType(typeFilter.movies ? "movie" : "series");
      }
      try {
        const validated = CHECKOUT_FORM_VALIDATION_SCHEMA.validateSync({
          year,
        });
        setFilterYear(validated.year ?? "");
        setYearError("");
      } catch (error) {
        setYearError(error.message);
      }
    }, 1000);

    return () => clearTimeout(timerRef);
  }, [typeFilter.movies, typeFilter.series, year, setFilterYear, setType]);

  const handleFilterYear = event => {
    if (!event.target.value) return setYear("");
    const inputYear = Number(event.target.value);

    return setYear(inputYear);
  };

  const handleCheckbox = inputType => {
    const other = inputType === "movies" ? "series" : "movies";
    if (typeFilter[inputType] && !typeFilter[other]) {
      setTypeError(t("movies.filter.typeError"));

      return;
    }

    setTypeError("");

    setTypeFilter({
      ...typeFilter,
      [inputType]: !typeFilter[inputType],
    });
  };

  return (
    <Dropdown
      buttonStyle="text"
      closeOnSelect={false}
      icon={Filter}
      isOpen={isOpen}
      onClick={() => setIsOpen(prev => !prev)}
    >
      <Menu className="align-center flex w-80 max-w-none flex-col p-4">
        <div
          style={{
            width: "100%",
            padding: "16px",
            boxSizing: "border-box",
          }}
        >
          <div className="flex justify-between">
            <Label htmlFor="filter-year">Year:</Label>
            <button onClick={handleClose}>
              <Close />
            </button>
          </div>
          <Input
            className="m-3"
            error={yearError}
            id="filter-year"
            placeholder={t("movies.filter.yearPlaceholder")}
            type="number"
            value={year}
            onChange={handleFilterYear}
          />
        </div>
        <Divider />
        <div>
          <Label className="m-2">{t("movies.filter.typeLabel")}</Label>
          <div className="flex items-center">
            <div className="m-4 flex gap-4">
              <Label htmlFor="movies">{t("movies.filter.movies")}</Label>
              <Checkbox
                checked={typeFilter.movies}
                id="movies"
                onChange={() => handleCheckbox("movies")}
              />
            </div>
            <div className="m-4 flex gap-4">
              <Label htmlFor="series">{t("movies.filter.series")}</Label>
              <Checkbox
                checked={typeFilter.series}
                id="series"
                onChange={() => handleCheckbox("series")}
              />
            </div>
          </div>
          <div>
            {typeError && (
              <div className="flex justify-center text-sm text-red-600">
                {typeError}
              </div>
            )}
          </div>
        </div>
      </Menu>
    </Dropdown>
  );
};
