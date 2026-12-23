import axios from "axios";
import { keysToCamelCase } from "neetocist";
import { Toastr } from "neetoui";

const transformResponseKeysToCamelCase = response => {
  if (response.data) response.data = keysToCamelCase(response.data);
};

const responseInterceptors = () => {
  axios.interceptors.response.use(response => {
    transformResponseKeysToCamelCase(response);
    if (response.data?.Response === "False") {
      console.log(response.data?.Error);
      if (!(response.data?.Error === "Incorrect IMDb ID.")) {
        Toastr.error(response.data?.Error || "No results found", {
          autoClose: 1000,
        });
      }
    }

    return response.data;
  });
};

export default function initializeAxios() {
  axios.defaults.baseURL = "https://www.omdbapi.com/";
  axios.defaults.params = {
    apikey: process.env.REACT_APP_OMDB_API_KEY,
  };
  responseInterceptors();
}
