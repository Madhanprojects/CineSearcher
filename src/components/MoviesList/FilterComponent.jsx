import { Filter } from "neetoicons";
import { Dropdown, Input, Label, Checkbox } from "neetoui";

export const FilterComponent = () => {
  const { Menu, Divider } = Dropdown;

  return (
    <Dropdown closeOnSelect={false} icon={Filter}>
      <Menu className="!max-w-none">
        <div className="w-74">
          <Label for="filter-year">Year:</Label>
          <Input
            id="filter-year"
            max={2026}
            min={1900}
            placeholder="Enter a Year"
            type="number"
          />
        </div>
        <Divider />
        <Label>Type:</Label>
        <div className="flex">
          <Label for="movies">movies</Label>
          <Checkbox id="movies" />
          <Label for="series">series</Label>
          <Checkbox id="series" />
        </div>
      </Menu>
    </Dropdown>
  );
};
