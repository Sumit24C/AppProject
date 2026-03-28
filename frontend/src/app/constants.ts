// export const BASE_URL = "http://192.168.1.12:8080";

import axios from "axios";

export const api = axios.create({
  baseURL: "http://192.168.1.12:8080",
});
