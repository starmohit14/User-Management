import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

// Fetch all users
export const fetchUsers = async () => {
  return axios.get(API_URL);
};

// Create new user
export const createUser = async (user) => {
  return axios.post(API_URL, user);
};

// Update user
export const updateUser = async (id, user) => {
  return axios.put(`${API_URL}/${id}`, user);
};

// Delete user
export const deleteUser = async (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
