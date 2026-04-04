import { useState, useEffect } from "react";

export default function Diary() {
  const [content, setContent] = useState("");
  const [mood, setMood] = useState("");
  const [entries, setEntries] = useState([]);

  const loadEntries = async () => {
    const res = await fetch("/api/diary", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    });

    const data = await res.json();
    setEntries(data.entries);
  };

  const saveEntry = async () => {
    await fetch("/api/diary", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
      body: JSON.stringify({ content, mood }),
    });

    setContent("");
    setMood("");
    loadEntries();
  };

  useEffect(() => {
    loadEntries();
  }, []);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">📖 My Diary</h1>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write today's thoughts..."
        className="border w-full p-3 h-40 rounded"
      />

      <input
        type="text"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        placeholder="Mood (happy, sad, excited...)"
        className="border w-full p-2 mt-2 rounded"
      />

      <button
        onClick={saveEntry}
        className="mt-3 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Save Entry
      </button>

      <h2 className="text-xl font-semibold mt-6">Previous Entries</h2>

      <div className="mt-4 space-y-3">
        {entries.map((e) => (
          <div key={e.id} className="border p-4 rounded bg-gray-50">
            <p className="text-sm text-gray-500">
              {new Date(e.created_at).toLocaleDateString()}
            </p>

            {e.mood && (
              <p className="text-sm text-blue-600 mb-1">Mood: {e.mood}</p>
            )}

            <p>{e.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}