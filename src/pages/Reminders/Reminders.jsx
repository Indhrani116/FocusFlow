import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Reminders.css";

function Reminders() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [reminders, setReminders] = useState(() => {
    const saved = localStorage.getItem("reminders");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "reminders",
      JSON.stringify(reminders)
    );
  }, [reminders]);

  const addReminder = () => {
    if (!title || !date || !time) {
      alert("Please fill all fields");
      return;
    }

    const newReminder = {
      id: Date.now(),
      title,
      date,
      time,
    };

    setReminders([newReminder, ...reminders]);

    setTitle("");
    setDate("");
    setTime("");
  };

  const deleteReminder = (id) => {
    setReminders(
      reminders.filter(
        (reminder) => reminder.id !== id
      )
    );
  };

  return (
    <div className="reminder-page">

      <button
        className="back-btn"
        onClick={() => navigate("/home")}
      >
        ← Back
      </button>

      <h1 className="reminder-title">
        Reminders
      </h1>

      <div className="reminder-form">

        <input
          type="text"
          placeholder="Reminder Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button onClick={addReminder}>
          Add Reminder
        </button>

      </div>

      {reminders.map((reminder) => (
        <div
          key={reminder.id}
          className="reminder-card"
        >
          <div>
            <h3>{reminder.title}</h3>
            <p>📅 {reminder.date}</p>
            <p>⏰ {reminder.time}</p>
          </div>

          <button
            className="delete-btn"
            onClick={() =>
              deleteReminder(reminder.id)
            }
          >
            ❌
          </button>
        </div>
      ))}

    </div>
  );
}

export default Reminders;