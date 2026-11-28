import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000/api";

export const getAllVideos = () => {
    return axios.get(`${API_BASE_URL}/videos/`);
};

export const getOneVideo = (id) => {
    return axios.get(`${API_BASE_URL}/videos/${id}/`);
};

export const getShorts = () =>
    axios.get(`${API_BASE_URL}/shorts/`);

// REGISTER API
export const registerUser = (data) => {
    return axios.post(`${API_BASE_URL}/register/`, data);
};

// LOGIN API
export const loginUser = (data) => {
    return axios.post(`${API_BASE_URL}/login/`, data);
};