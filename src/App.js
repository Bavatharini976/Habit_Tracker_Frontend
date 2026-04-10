import React, { useEffect, useState } from "react";
import { getHabits, addHabit, deleteHabit } from "./api";

function App() {
  const [habits, setHabits] = useState([]);
  const [name, setName] = useState("");

  const fetchHabits = async () => {
    const res = await getHabits();
    setHabits(res.data);
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const handleAdd = async () => {
    if (!name) return;
    await addHabit(name);
    setName("");
    fetchHabits();
  };

  const handleDelete = async (id) => {
    await deleteHabit(id);
    fetchHabits();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Habit Tracker</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter habit"
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {habits.map((h) => (
          <li key={h.id}>
            {h.name} - {h.count}
            <button onClick={() => handleDelete(h.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;