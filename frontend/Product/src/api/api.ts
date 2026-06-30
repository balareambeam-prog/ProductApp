import axios from "axios";

export const api = axios.create({
  //baseURL: "https://10.0.2.2:7113",
  baseURL: "http://10.0.2.2:5220",
  timeout: 10000,
});