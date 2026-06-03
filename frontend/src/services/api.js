import axios from "axios";

const API = axios.create({
  baseURL: "https://product-visualization-dashboard.onrender.com/api",
});

export default API;