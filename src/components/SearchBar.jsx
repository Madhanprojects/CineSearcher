import { Search } from "neetoicons";
import { Input } from "neetoui";

export const SearchBar = () => (
  <div>
    <div>
      <Input
        className="w-full"
        placeholder="Search for movies, TV shows, people..."
        prefix={<Search />}
      />
    </div>
  </div>
);
