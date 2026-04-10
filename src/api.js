import axios from "axios";

const API_URL = "https://habit-tracker-p7ym.onrender.com"; // change after deploy

export const getHabits = () => axios.get(`${API_URL}/habits`);
export const addHabit = (name) =>
  axios.post(`${API_URL}/habits`, { name });

export const deleteHabit = (id) =>
  axios.delete(`${API_URL}/habits/${id}`);