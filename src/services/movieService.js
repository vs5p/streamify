import axios from "axios";

const API_KEY = "950fb669";
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query) => {

  const response = await axios.get(BASE_URL, {
    params: {
      apikey: API_KEY,
      s: query
    }
  });

  return response.data.Search;

};