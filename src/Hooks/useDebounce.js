import { useEffect, useState } from "react";

import { INITIAL_PAGE } from "components/Movies/constants";
import { useStoreMovies } from "stores/useStoreMovies";

const useDebounce = (value, delay = 1000) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  const setPage = useStoreMovies(state => state.setPage);
  useEffect(() => {
    const timerRef = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    setPage(INITIAL_PAGE);

    return () => clearTimeout(timerRef);
  }, [value]);

  return debouncedValue;
};

export default useDebounce;
