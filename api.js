import axios from "axios";

const API = axios.create({
  baseURL: "https://products-catalog-practice-1.onrender.com/api",
});

export default API;
