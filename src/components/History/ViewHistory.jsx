import { Typography } from "neetoui";
import { useStoreHistory } from "stores/useStoreHistory";

export const ViewHistory = () => {
  const moviesHistory = useStoreHistory(store => store.moviesHistory);

  return (
    <div className="w-full p-2">
      <Typography className="mb-5 border-b border-gray-300 pb-2" style="h1">
        View History
      </Typography>
      <div className="flex h-64 flex-col  overflow-y-auto">
        {moviesHistory.map(movie => (
          <div className="history-item" key={movie.Title}>
            {" "}
            {movie.Title}
          </div>
        ))}
      </div>
    </div>
  );
};
