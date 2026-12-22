import { Search } from "neetoicons";
import { Input } from "neetoui";
import { useStoreMovies } from "stores/useStoreMovies";

console.log("in the Search Bar module");
export const SearchBar = () => {
  const setSearchedValue = useStoreMovies(store => store.setSearchedValue);
  const searchedValue = useStoreMovies(store => store.searchedValue);
  const handleSearch = event => {
    console.log(event.target.value);
    setSearchedValue(event.target.value);
  };

  return (
    <div>
      <Input
        className="w-full"
        placeholder="Search for movies, TV shows, people..."
        prefix={<Search />}
        value={searchedValue}
        onChange={handleSearch}
      />
    </div>
  );
};
