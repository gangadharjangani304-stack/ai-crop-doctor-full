import axios from 'axios';

// Create an Axios instance
const API = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// Automatically attach JWT token to requests if the user is logged in
API.interceptors.request.use((req) => {
    const token = localStorage.getItem('farmerToken');
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export default API;