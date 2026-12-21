import axios from "axios";

const apikey = process.env.REACT_APP_OMDB_API_KEY;

const show = params =>
  axios.get("", {
    params: {
      apikey,
      ...params,
    },
  });

const movieDetailsApi = { show };
export default movieDetailsApi;
