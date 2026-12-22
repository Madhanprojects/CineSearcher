import { QUERY_KEYS } from "constants/query";

import movieDetailsApi from "apis/movieDetails";
import { useQuery } from "react-query";

export const useFetchMovieDetails = params =>
  useQuery({
    queryKey: [QUERY_KEYS.MOVIEDETAILS, params],

    queryFn: () => movieDetailsApi.show(params),

    enabled: Boolean(params),
  });
