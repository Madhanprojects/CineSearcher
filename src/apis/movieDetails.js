import axios from "axios";

import { BASE_URL } from "./constants";

const show = params =>
  axios.get(BASE_URL, {
    params,
  });

const movieDetailsApi = { show };

export default movieDetailsApi;
