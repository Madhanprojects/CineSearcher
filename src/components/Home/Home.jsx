import { Header } from "components/commons";
import { ViewHistory } from "components/History/ViewHistory";
import { MoviesList } from "components/Movies/List";
import { SearchBar } from "components/Movies/SearchBar";

export const Home = () => (
  <>
    <Header />
    <div className="flex min-h-screen flex-row items-stretch gap-5">
      <div className="w-2/3">
        <SearchBar />
        <MoviesList />
      </div>
      <div className="w-1/3">
        <ViewHistory />
      </div>
    </div>
  </>
);
