import axios from "axios";

const BASE_URL = "https://localhost:7001/api";   // <-- Change to your API URL

const employeeApi = axios.create({
    baseURL: BASE_URL,
});

export default employeeApi;