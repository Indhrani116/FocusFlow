import { useState, useEffect } from "react";

import todoImg from "../assets/todo-preview.png";
import journalImg from "../assets/journal-preview.png";
import reminderImg from "../assets/reminder-preview.png";
import trackerImg from "../assets/tracker-preview.png";

function Features() {
  const slides = [
    {
      title: "To-Do List",
      description:
        "Manage daily tasks, deadlines and priorities effortlessly.",
      image: todoImg,
    },
    {
      title: "Journal",
      description:
        "Capture thoughts, reflections and important notes.",
      image: journalImg,
    },
    {
      title: "Reminders",
      description:
        "Never miss important deadlines and events.",
      image: reminderImg,
    },
    {
      title: "Habit Tracker",
      description:
        "Build consistency and monitor your progress.",
      image: trackerImg,
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-6 bg-white">
      <div
        className="relative max-w-5xl mx-auto h-[300px] rounded-2xl overflow-hidden shadow-lg"
        style={{
          backgroundImage: `url(${slides[current].image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
          <h2 className="text-4xl font-semibold text-white mb-4">
            {slides[current].title}
          </h2>

          <p className="text-white text-lg max-w-xl">
            {slides[current].description}
          </p>

          <div className="flex gap-3 mt-6">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  current === index
                    ? "bg-[#9FA1FF]"
                    : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;