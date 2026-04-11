import axios from "axios";

const API_URL = "https://habit-tracker-p7ym.onrender.com/api";

export const getHabits = () => axios.get(`${API_URL}/habits`);

export const addHabit = (title) =>
  axios.post(`${API_URL}/habits`, { title, done: false });

export const deleteHabit = (id) =>
  axios.delete(`${API_URL}/habits/${id}`);