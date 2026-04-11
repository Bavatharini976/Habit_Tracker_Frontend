import React, { useEffect, useState } from "react";
import { getHabits, addHabit, deleteHabit } from "./api";

function App() {
  const [habits, setHabits] = useState([]);
  const [title, setTitle] = useState("");

  const fetchHabits = async () => {
    try {
      const res = await getHabits();
      setHabits(Object.values(res.data));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddHabit = async () => {
    if (!title) return;

    try {
      await addHabit(title);
      setTitle("");
      fetchHabits();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteHabit = async (id) => {
    try {
      await deleteHabit(id);
      fetchHabits();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Habit Tracker</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter habit"
      />
      <button onClick={handleAddHabit}>Add</button>

      <ul>
        {habits.map((h) => (
          <li key={h.id}>
            {h.title}
            <button onClick={() => handleDeleteHabit(h.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;