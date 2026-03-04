import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const recognitionRef = useRef(null);
  const bottomRef = useRef(null);

  const [conversation, setConversation] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [awaitShiftConfirmation, setAwaitShiftConfirmation] = useState(false);

  // Scroll to bottom whenever conversation updates
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversation]);

  // Add AI message as a single chunk (all at once)
  const speakChunk = (text) => {
    setConversation((prev) => [...prev, { sender: "ai", text }]);
  };

  // Start conversation example
  const startConversation = () => {
    speakChunk("How can I help you");
  };

  // Process user messages
  const processUserMessage = (message) => {
    setConversation((prev) => [...prev, { sender: "user", text: message }]);
    const msg = message.toLowerCase();

    if (msg.includes("shift")) {
      speakChunk("Do you want to change your shift? Please say yes to confirm");
      setAwaitShiftConfirmation(true);
    } else if (awaitShiftConfirmation && (msg.includes("yes") || msg.includes("confirm"))) {
      speakChunk("Redirecting you to the shift change page");
      setAwaitShiftConfirmation(false);
      setTimeout(() => {
        window.location.href = "https://www.effectiveai.net/scr-form.html";
      }, 1500);
    } else if (awaitShiftConfirmation && (msg.includes("no") || msg.includes("cancel"))) {
      speakChunk("Shift change canceled");
      setAwaitShiftConfirmation(false);
    } else if (msg.includes("hi")) {
      speakChunk("Hi");
      speakChunk("What is your name?");
    } else {
      speakChunk("I can help with Occurrence Reports, Teddy Bear tracking, or Shift changes");
    }
  };

  // Speech recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      processUserMessage(transcript);
      setIsListening(false);
    };
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
  }, []);

  const startListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userInput.trim()) return;
    processUserMessage(userInput);
    setUserInput("");
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-gray-50">

      {/* Avatar Section */}
      <div className="h-[40%] bg-blue-700 flex flex-col items-center justify-center">
        <div
          onClick={startConversation}
          className="w-28 h-28 rounded-full bg-white flex items-center justify-center text-4xl shadow-xl active:scale-95 transition"
        >
          🤖
        </div>
        <p className="text-white mt-4 font-semibold text-xl">
          EMS AI Assistant
        </p>
      </div>

      {/* Conversation Section */}
      <div className="h-[55%] px-4 py-3 bg-white border-t border-b rounded-t-lg mx-4 mt-2 overflow-y-auto mb-3 flex flex-col gap-2">
        {conversation.map((msg, index) => (
          <div
            key={index}
            className="px-4 py-2 rounded-2xl shadow text-lg break-words inline-block"
            style={{
              backgroundColor: msg.sender === "ai" ? "#bfdbfe" : "#e5e7eb",
              color: msg.sender === "ai" ? "#1e3a8a" : "#111827",
              maxWidth: "fit-content",
            }}
          >
            {msg.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Bottom Input Section */}
      <div className="h-[5%] bg-white border-t px-3 py-2 flex items-center">
        <form onSubmit={handleSubmit} className="flex items-center w-full space-x-2">
          <button
            type="button"
            onClick={startListening}
            className={`w-11 h-11 rounded-full flex items-center justify-center text-white ${
              isListening ? "bg-red-500" : "bg-green-600"
            }`}
          >
            🎤
          </button>

          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Type or speak..."
            className="flex-1 px-4 py-2 rounded-full border focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
          />

          <button
            type="submit"
            className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center"
          >
            ➤
          </button>
        </form>
      </div>
    </div>
  );
}