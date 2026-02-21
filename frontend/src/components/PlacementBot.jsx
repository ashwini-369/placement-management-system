import React, { useState } from "react";

function PlacementBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi 👋 I'm PlacementBot. I can guide you about placements, resume, skills & interviews!", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const botReply = (msg) => {
    msg = msg.toLowerCase();

    // greeting
    if (msg.includes("hi") || msg.includes("hello"))
      return "Hello 😊 How can I help you with placements today?";

    // cgpa eligibility
    if (msg.includes("cgpa") || msg.includes("eligibility"))
      return "Most companies require 6-7 CGPA. Some product companies need 8+ CGPA and no backlogs.";

    // resume help
    if (msg.includes("resume"))
      return "Resume tips: 1 page only, add skills, projects, internships, achievements and keep it ATS friendly.";

    // skill gap
    if (msg.includes("skill") || msg.includes("improve"))
      return "To improve placement chances: Learn DSA, Aptitude, Communication, and do 2-3 real world projects.";

    // interview
    if (msg.includes("interview"))
      return "Interview preparation: Study DSA, DBMS, OS, OOPs, aptitude and practice HR questions.";

    // jobs
    if (msg.includes("job"))
      return "Go to dashboard → Job Listings to see and apply for available companies.";

    // internships
    if (msg.includes("internship"))
      return "Internships increase placement chances. Add your internships in Internship section.";

    // company
    if (msg.includes("company"))
      return "Top hiring companies: Infosys, TCS, Wipro, Accenture, Capgemini. Prepare aptitude & coding.";

    // chatbot help
    if (msg.includes("what can you do"))
      return "I can guide you on resume building, skills, interviews, eligibility and placements.";

    return "I'm here to guide you on placements 😊 Ask about resume, skills, interviews or jobs.";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user" };
    const botMsg = { text: botReply(input), sender: "bot" };

    setMessages([...messages, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      {/* floating button */}
      <div
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-3 rounded-full shadow-lg cursor-pointer z-50"
      >
        🤖
      </div>

      {/* chat box */}
      {open && (
        <div className="fixed bottom-20 right-6 w-80 bg-white shadow-2xl rounded-xl p-3 z-50 border border-green-200">
          <div className="font-bold text-green-600 mb-2">Placement Assistant</div>

          <div className="h-60 overflow-y-auto text-sm bg-gray-100 p-2 rounded">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`my-1 ${m.sender === "user" ? "text-right" : "text-left"}`}
              >
                <span className={`px-2 py-1 rounded ${m.sender === "user" ? "bg-green-500 text-white" : "bg-gray-300"}`}>
                  {m.text}
                </span>
              </div>
            ))}
          </div>

          <div className="flex mt-2">
            <input
              className="flex-1 border rounded px-2 py-1 text-sm"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about placements..."
            />
            <button
              onClick={sendMessage}
              className="bg-green-500 text-white px-3 ml-2 rounded"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default PlacementBot;