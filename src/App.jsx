import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Home from "./pages/Home/Home";
import Todo from "./pages/Todo/Todo";
import Journal from "./pages/Journal/Journal";
import Reminders from "./pages/Reminders/Reminders";
import HabitTracker from "./pages/HabitTracker/HabitTracker";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<LandingPage />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/home" element={<Home />} />

        <Route path="/todo" element={<Todo />} />

        <Route path="/journal" element={<Journal />} />

        <Route
          path="/reminders"
          element={<Reminders />}
        />

        <Route
          path="/habit-tracker"
          element={<HabitTracker />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;