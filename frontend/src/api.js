import axios from "axios";

const baseURL = process.env.REACT_APP_API_URL || ""; // e.g., https://your-backend.onrender.com

const api = axios.create({
  baseURL
});

export default api;




