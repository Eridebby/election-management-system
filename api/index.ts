import config from "../utils/config";
import axios from "axios";

const api = axios.create({
  baseURL: config.API_URL,
});

export default api;
