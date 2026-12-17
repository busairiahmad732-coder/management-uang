import axios from "axios";

const API_URL = "https://6b1a1da79db001fe3a88e8dc.mockapi.io/data-uang";

export const getUsers = () => {
    return axios.get(API_URL);
}

export const createUser = (data) => {
    return axios.post(API_URL, data);
}

export const updateUsers = (id, data) => {
    return axios.put(`${API_URL}/${id}`, data);
}