import axios from "axios";
import { keysToCamelCase } from "neetocist";
import { Toastr } from "neetoui";

const transformResponseKeysToCamelCase = response => {
  if (response.data) response.data = keysToCamelCase(response.data);
};

const responseInterceptors = () => {
  axios.interceptors.response.use(response => {
    transformResponseKeysToCamelCase(response);
    if (!response.data) Toastr.error("No results Found");

    return response.data;
  });
};

export default function initializeAxios() {
  axios.defaults.baseURL = "https://www.omdbapi.com/";
  responseInterceptors();
}
