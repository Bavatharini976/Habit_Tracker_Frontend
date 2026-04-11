const API_URL = "https://habit-tracker-p7ym.onrender.com/api";

export const getHabits = async () => {
  const res = await fetch(`${API_URL}/habits`);
  return res.json();
};

export const addHabit = async (title) => {
  await fetch(`${API_URL}/habits`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, done: false }),
  });
};

export const deleteHabit = async (id) => {
  await fetch(`${API_URL}/habits/${id}`, {
    method: "DELETE",
  });
};