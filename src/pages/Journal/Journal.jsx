import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Journal.css";

function Journal() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("journalEntries");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "journalEntries",
      JSON.stringify(entries)
    );
  }, [entries]);

  const saveEntry = () => {
    if (!title.trim() || !content.trim()) return;

    const newEntry = {
      id: Date.now(),
      title,
      content,
      date: new Date().toLocaleDateString(),
    };

    setEntries([newEntry, ...entries]);

    setTitle("");
    setContent("");
  };

  const deleteEntry = (id) => {
    setEntries(
      entries.filter((entry) => entry.id !== id)
    );
  };

  return (
    <div className="journal-page">

      <button
        className="back-btn"
        onClick={() => navigate("/home")}
      >
        ← Back
      </button>

      <div className="journal-banner">
        Every day is a new page in your story.
      </div>

      <h1>Journal</h1>

      <div className="journal-form">

        <input
          type="text"
          placeholder="Entry Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your thoughts..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button onClick={saveEntry}>
          Save Entry
        </button>

      </div>

      <div className="entries-section">

        {entries.map((entry) => (
          <div
            key={entry.id}
            className="entry-card"
          >
            <div className="entry-header">
              <h3>{entry.title}</h3>

              <button
                onClick={() =>
                  deleteEntry(entry.id)
                }
              >
                ❌
              </button>
            </div>

            <p className="entry-date">
              {entry.date}
            </p>

            <p>{entry.content}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Journal;