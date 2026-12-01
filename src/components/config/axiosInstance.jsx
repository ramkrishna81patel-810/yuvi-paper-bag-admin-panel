import axios from "axios";

console.log("API URL:", process.env.REACT_APP_API_URL);
console.log("ENV:", process.env);

const axiosInstance = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export default axiosInstance;