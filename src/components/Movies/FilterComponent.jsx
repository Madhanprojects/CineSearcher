import { useState } from "react";

import { t } from "i18next";
import { Filter, Close } from "neetoicons";
import { Dropdown, Input, Label, Checkbox } from "neetoui";
import {
  useQueryParams,
  StringParam,
  NumberParam,
  withDefault,
} from "use-query-params";

import { CHECKOUT_FORM_VALIDATION_SCHEMA, INITIAL_PAGE } from "./constants";

export const FilterComponent = () => {
  const [query, setQuery] = useQueryParams({
    y: StringParam,
    type: StringParam,
    page: withDefault(NumberParam, INITIAL_PAGE),
  });

  const { y: yearFilter, type } = query;

  const [year, setYear] = useState(yearFilter || "");
  const [yearError, setYearError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [typeError, setTypeError] = useState("");

  const { Menu, Divider } = Dropdown;

  const typeFilter = {
    movies: type !== "series",
    series: type !== "movie",
  };

  const handleClose = () => {
    setQuery(
      {
        y: undefined,
        type: undefined,
        page: INITIAL_PAGE,
      },
      "replaceIn"
    );

    setYear("");
    setYearError("");
    setTypeError("");
    setIsOpen(false);
  };

  const handleFilterYear = event => {
    const inputYear = event.target.value;

    setYear(inputYear);

    try {
      const validated = CHECKOUT_FORM_VALIDATION_SCHEMA.validateSync({
        year: inputYear,
      });

      setQuery(
        {
          y: validated.year || undefined,
          page: INITIAL_PAGE,
        },
        "replaceIn"
      );

      setYearError("");
    } catch (error) {
      setYearError(error.message);
    }
  };

  const getSelectedType = ({ movies, series }) => {
    if (movies === series) return undefined;

    return movies ? "movie" : "series";
  };

  const handleCheckbox = inputType => {
    const other = inputType === "movies" ? "series" : "movies";

    if (typeFilter[inputType] && !typeFilter[other]) {
      setTypeError(t("movies.filter.typeError"));

      return;
    }

    setTypeError("");

    const updatedFilters = {
      ...typeFilter,
      [inputType]: !typeFilter[inputType],
    };

    const selectedType = getSelectedType(updatedFilters);

    setQuery(
      {
        type: selectedType,
        page: INITIAL_PAGE,
      },
      "replaceIn"
    );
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
          {typeError && (
            <div className="flex justify-center text-sm text-red-600">
              {typeError}
            </div>
          )}
        </div>
      </Menu>
    </Dropdown>
  );
};
