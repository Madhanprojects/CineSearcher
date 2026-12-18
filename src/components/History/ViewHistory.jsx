import { Typography } from "neetoui";
import { useStoreHistory } from "stores/useStoreHistory";

export const ViewHistory = () => {
  const moviesHistory = useStoreHistory(store => store.moviesHistory);

  return (
    <>
      <Typography style="h1">View History</Typography>
      <div className="flex h-64 flex-col  overflow-y-auto border p-4">
        {moviesHistory.map(movie => (
          <div className="history-item" key={movie.Title}>
            {" "}
            {movie.Title}
          </div>
        ))}
      </div>
    </>
  );
};
