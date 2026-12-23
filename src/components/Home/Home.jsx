import { Header } from "components/commons";
import { ViewHistory } from "components/History/ViewHistory";
import { MoviesList } from "components/Movies/List";
import { SearchBar } from "components/Movies/SearchBar";

export const Home = () => (
  <>
    <Header />
    <div className="flex min-h-screen flex-row items-stretch gap-5">
      <div className="w-2/3 pr-12">
        <SearchBar />
        <MoviesList />
      </div>
      <div className="fixed bottom-0 right-0 top-0 w-1/3 border-l border-gray-200 bg-white p-4">
        <ViewHistory />
      </div>
    </div>
  </>
);
