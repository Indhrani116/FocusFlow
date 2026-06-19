import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./HabitTracker.css";

function HabitTracker() {
  const navigate = useNavigate();

  const [habit, setHabit] = useState("");

  const days = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
  ];

  const [habits, setHabits] = useState(() => {
    try {
      const saved = localStorage.getItem("habits");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "habits",
      JSON.stringify(habits)
    );
  }, [habits]);

  const addHabit = () => {
    if (!habit.trim()) {
      alert("Enter a habit");
      return;
    }

    const newHabit = {
      id: Date.now(),
      name: habit,
      progress: {
        Mon: false,
        Tue: false,
        Wed: false,
        Thu: false,
        Fri: false,
        Sat: false,
        Sun: false,
      },
    };

    setHabits([...habits, newHabit]);
    setHabit("");
  };

  const toggleDay = (habitId, day) => {
    setHabits(
      habits.map((habit) =>
        habit.id === habitId
          ? {
              ...habit,
              progress: {
                ...habit.progress,
                [day]: !habit.progress?.[day],
              },
            }
          : habit
      )
    );
  };

  const deleteHabit = (id) => {
    setHabits(
      habits.filter(
        (habit) => habit.id !== id
      )
    );
  };

  return (
    <div className="tracker-page">

      <button
        className="back-btn"
        onClick={() => navigate("/home")}
      >
        ← Back
      </button>

      <h1>Habit Tracker</h1>

      <div className="habit-input">
        <input
          type="text"
          placeholder="Add Habit"
          value={habit}
          onChange={(e) =>
            setHabit(e.target.value)
          }
        />

        <button onClick={addHabit}>
          Add
        </button>
      </div>

      <div className="tracker-table">

        <div className="table-header">
          <div className="habit-column">
            Habit
          </div>

          {days.map((day) => (
            <div key={day}>
              {day}
            </div>
          ))}

          <div>Delete</div>
        </div>

        {habits.map((habit) => (
          <div
            key={habit.id}
            className="table-row"
          >

            <div className="habit-column">
              {habit.name}
            </div>

            {days.map((day) => (
              <input
                key={day}
                type="checkbox"
                checked={
                  habit.progress?.[day] ||
                  false
                }
                onChange={() =>
                  toggleDay(
                    habit.id,
                    day
                  )
                }
              />
            ))}

            <button
              className="delete-btn"
              onClick={() =>
                deleteHabit(habit.id)
              }
            >
              ❌
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default HabitTracker;