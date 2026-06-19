import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">

      <div className="home-navbar">
        <h1>FocusFlow</h1>

        <button
  className="logout-btn"
  onClick={() => navigate("/")}
>
  Logout
</button>
      </div>

      <div className="quote-section">
        <h2>
          Small progress every day adds up to big results.
        </h2>
      </div>

      <div className="dashboard-grid">

        <div
          className="dashboard-card"
          onClick={() => navigate("/todo")}
        >
          📝
          <h3>To-Do List</h3>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/journal")}
        >
          📖
          <h3>Journal</h3>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/reminders")}
        >
          ⏰
          <h3>Reminders</h3>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/habit-tracker")}
        >
          📊
          <h3>Habit Tracker</h3>
        </div>

      </div>

    </div>
  );
}

export default Home;