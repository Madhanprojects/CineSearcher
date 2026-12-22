import axios from "axios";

import { BASE_URL } from "./constants";

const fetch = params =>
  axios.get(BASE_URL, {
    params,
  });

const moviesApi = { fetch };

export default moviesApi;
