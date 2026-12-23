import { Header } from "components/commons";
import { ViewHistory } from "components/History/ViewHistory";
import { MoviesList } from "components/Movies/List";
import { SearchBar } from "components/Movies/SearchBar";

export const Home = () => (
  <div className="min-h-screen">
    <Header />
    <div className="flex flex-row">
      <div className="w-2/3 px-9 py-4">
        <SearchBar />
        <MoviesList />
      </div>
      <div className="fixed bottom-0 right-0 top-16 flex w-1/3 flex-col overflow-hidden border-l border-gray-200 bg-white p-4">
        <ViewHistory />
      </div>
    </div>
  </div>
);
