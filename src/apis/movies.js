import axios from "axios";

const apikey = process.env.REACT_APP_OMDB_API_KEY;

const fetch = params =>
  axios.get("", {
    params: {
      apikey,
      ...params,
    },
  });

const moviesApi = { fetch };

export default moviesApi;
