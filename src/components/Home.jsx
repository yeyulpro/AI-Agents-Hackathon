// // cSpell:disable

import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const recognitionRef = useRef(null);
  const bottomRef = useRef(null);

  const [conversation, setConversation] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  
  // States for specific flow confirmations
  const [awaitShiftConfirmation, setAwaitShiftConfirmation] = useState(false);
  const [awaitChecklistConfirmation, setAwaitChecklistConfirmation] = useState(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversation]);

  const speakChunk = (text) => {
    setConversation((prev) => [...prev, { sender: "ai", text }]);
  };

  const startConversation = () => {
    if (conversation.length === 0) {
      speakChunk("Hello! I'm your EMS Assistant. I can assist with Occurrence Reports, Teddy Bear tracking, Shift Changes, or your Paramedic Checklist. What can I do for you?");
    }
  };

  const processUserMessage = (message) => {
    setConversation((prev) => [...prev, { sender: "user", text: message }]);
    const msg = message.toLowerCase();

    // 1. SHIFT CHANGE LOGIC
    if (msg.includes("shift")) {
      speakChunk("Do you want to change your shift? Please say 'Yes' to confirm.");
      setAwaitShiftConfirmation(true);
      setAwaitChecklistConfirmation(false);
    } 
    
    // 2. PARAMEDIC CHECKLIST LOGIC
    else if (msg.includes("checklist") || msg.includes("paramedic checklist")) {
      speakChunk("Would you like to review your Paramedic Checklist? Say 'Yes' to proceed.");
      setAwaitChecklistConfirmation(true);
      setAwaitShiftConfirmation(false);
    }

    // 3. CONFIRMATION LOGIC (YES/CONFIRM)
    else if ((msg.includes("yes") || msg.includes("confirm"))) {
      if (awaitShiftConfirmation) {
        speakChunk("Redirecting you to the Shift Change portal...");
        setAwaitShiftConfirmation(false);
        setTimeout(() => { navigate("/shift-change"); }, 1500);
      } else if (awaitChecklistConfirmation) {
        speakChunk("Opening your Paramedic Checklist now...");
        setAwaitChecklistConfirmation(false);
        setTimeout(() => { navigate("/checklist"); }, 1500);
      } else {
        speakChunk("I'm sorry, I wasn't sure what you were confirming. How can I help?");
      }
    }

    // 4. CANCEL LOGIC (NO/CANCEL)
    else if (msg.includes("no") || msg.includes("cancel")) {
      speakChunk("Action cancelled. Is there anything else you need?");
      setAwaitShiftConfirmation(false);
      setAwaitChecklistConfirmation(false);
    }

    // 5. OTHER COMMANDS
    else if (msg.includes("hi") || msg.includes("hello")) {
      speakChunk("Hi there! I can help with Occurrence Reports, Teddy Bear tracking, Shift Changes, or the Paramedic Checklist.");
    } 
    else {
      speakChunk("I'm trained to help with Occurrence Reports, Teddy Bear tracking, Shift Changes, and the Paramedic Checklist. Which would you like to access?");
    }
  };

  // ... (Speech recognition useEffect remains the same as previous version)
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
      if (isListening) recognitionRef.current.stop();
      else { recognitionRef.current.start(); setIsListening(true); }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userInput.trim()) return;
    processUserMessage(userInput);
    setUserInput("");
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-slate-50 font-sans">
      {/* Header / Avatar */}
      <div className="flex-[4] bg-gradient-to-b from-[#1e40af] to-[#3b82f6] flex flex-col items-center justify-center relative overflow-hidden">
        <div onClick={startConversation} className={`w-32 h-32 rounded-full bg-white flex items-center justify-center text-5xl shadow-2xl cursor-pointer hover:scale-105 transition-all z-10 ${isListening ? 'ring-8 ring-green-400/30' : ''}`}>
          🤖
        </div>
        <h1 className="text-white mt-4 font-bold text-2xl z-10">EMS AI Assistant</h1>
      </div>

      {/* Chat Area */}
      <div className="flex-[6] bg-white rounded-t-[2.5rem] -mt-10 z-20 shadow-xl overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto px-6 py-8 space-y-4">
          {conversation.map((msg, index) => (
            <div key={index} className={`flex ${msg.sender === "ai" ? "justify-start" : "justify-end"}`}>
              <div className={`max-w-[85%] px-5 py-3 text-base ${msg.sender === "ai" ? "bg-blue-50 text-blue-900 rounded-2xl rounded-tl-none border border-blue-100" : "bg-blue-600 text-white rounded-2xl rounded-tr-none"}`}>
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-gray-100">
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <button type="button" onClick={startListening} className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all ${isListening ? "bg-red-500 animate-pulse" : "bg-green-600 hover:bg-green-700"}`}>
              <span className="text-white text-xl">{isListening ? "■" : "🎤"}</span>
            </button>
            <div className="relative flex-1">
              <input type="text" value={userInput} onChange={(e) => setUserInput(e.target.value)} placeholder="Type a request..." className="w-full pl-5 pr-12 py-3 bg-gray-100 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 shadow-inner" />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-blue-600 font-bold text-2xl">➤</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
// import React, { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Home() {
//   const navigate = useNavigate();
//   const recognitionRef = useRef(null);
//   const bottomRef = useRef(null);

//   const [conversation, setConversation] = useState([]);
//   const [userInput, setUserInput] = useState("");
//   const [isListening, setIsListening] = useState(false);
//   const [awaitShiftConfirmation, setAwaitShiftConfirmation] = useState(false);

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [conversation]);

//   const speakChunk = (text) => {
//     setConversation((prev) => [...prev, { sender: "ai", text }]);
//   };

//   const startConversation = () => {
//     if (conversation.length === 0) {
//       speakChunk("Hello! I'm your EMS Assistant. How can I help you today?");
//     }
//   };

//   const processUserMessage = (message) => {
//     setConversation((prev) => [...prev, { sender: "user", text: message }]);
//     const msg = message.toLowerCase();

//     // Logic remains the same, styling improved below
//     if (msg.includes("shift")) {
//       speakChunk("Do you want to change your shift? Please say 'Yes' to confirm.");
//       setAwaitShiftConfirmation(true);
//     } else if (awaitShiftConfirmation && (msg.includes("yes") || msg.includes("confirm"))) {
//       speakChunk("Acknowledged. Redirecting you to the shift change portal...");
//       setAwaitShiftConfirmation(false);
//       setTimeout(() => {
//         window.location.href = "https://www.effectiveai.net/scr-form.html";
//       }, 1500);
//     } else if (awaitShiftConfirmation && (msg.includes("no") || msg.includes("cancel"))) {
//       speakChunk("Shift change request cancelled.");
//       setAwaitShiftConfirmation(false);
//     } else if (msg.includes("hi") || msg.includes("hello")) {
//       speakChunk("Hello there! What is your name?");
//     } else {
//       speakChunk("I can assist with Occurrence Reports, Teddy Bear tracking, or Shift changes.");
//     }
//   };

//   useEffect(() => {
//     const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//     if (!SpeechRecognition) return;

//     const recognition = new SpeechRecognition();
//     recognition.lang = "en-US";
//     recognition.continuous = false;

//     recognition.onresult = (event) => {
//       const transcript = event.results[0][0].transcript;
//       processUserMessage(transcript);
//       setIsListening(false);
//     };
//     recognition.onend = () => setIsListening(false);
//     recognitionRef.current = recognition;
//   }, []);

//   const startListening = () => {
//     if (recognitionRef.current) {
//       if (isListening) {
//         recognitionRef.current.stop();
//       } else {
//         recognitionRef.current.start();
//         setIsListening(true);
//       }
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!userInput.trim()) return;
//     processUserMessage(userInput);
//     setUserInput("");
//   };

//   return (
//     <div className="flex flex-col h-[100dvh] bg-slate-50 font-sans">
      
//       {/* Header / Avatar Section */}
//       <div className="flex-[4] bg-[#1e40af] bg-gradient-to-b from-[#1e40af] to-[#3b82f6] flex flex-col items-center justify-center relative overflow-hidden">
//         {/* Decorative background circle */}
//         <div className="absolute w-64 h-64 bg-white/10 rounded-full -top-10 -right-10 blur-2xl"></div>
        
//         <div
//           onClick={startConversation}
//           className={`w-32 h-32 rounded-full bg-white flex items-center justify-center text-5xl shadow-2xl cursor-pointer hover:scale-105 transition-transform duration-300 border-4 border-white/20 z-10 ${isListening ? 'ring-8 ring-green-400/30' : ''}`}
//         >
//           🤖
//         </div>
//         <h1 className="text-white mt-4 font-bold text-2xl tracking-tight z-10">EMS AI Assistant</h1>
//         <div className="flex items-center gap-2 mt-2 z-10">
//           <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
//           <p className="text-blue-100 text-sm font-medium">Online & Ready</p>
//         </div>
//       </div>

//       {/* Conversation Area */}
//       <div className="flex-[5] bg-white rounded-t-[2.5rem] -mt-10 z-20 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col">
//         <div className="flex-1 overflow-y-auto px-6 py-8 space-y-4 custom-scrollbar">
//           {conversation.length === 0 && (
//             <div className="text-center text-gray-400 mt-10 italic">
//               Tap the robot or type below to start...
//             </div>
//           )}
//           {conversation.map((msg, index) => (
//             <div
//               key={index}
//               className={`flex ${msg.sender === "ai" ? "justify-start" : "justify-end"} animate-in fade-in slide-in-from-bottom-2 duration-300`}
//             >
//               <div
//                 className={`max-w-[85%] px-5 py-3 shadow-sm text-base leading-relaxed ${
//                   msg.sender === "ai"
//                     ? "bg-blue-50 text-blue-900 rounded-2xl rounded-tl-none border border-blue-100"
//                     : "bg-blue-600 text-white rounded-2xl rounded-tr-none shadow-blue-200"
//                 }`}
//               >
//                 {msg.text}
//               </div>
//             </div>
//           ))}
//           <div ref={bottomRef} />
//         </div>
//       </div>

//       {/* Input Bar */}
//       <div className="p-4 bg-white border-t border-gray-100 flex items-center safe-area-bottom">
//         <form onSubmit={handleSubmit} className="flex items-center w-full gap-3">
//           <button
//             type="button"
//             onClick={startListening}
//             className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
//               isListening 
//                 ? "bg-red-500 animate-pulse ring-4 ring-red-100" 
//                 : "bg-green-600 hover:bg-green-700 active:scale-90"
//             }`}
//           >
//             {isListening ? (
//               <span className="w-3 h-3 bg-white rounded-sm"></span>
//             ) : (
//               <span className="text-white text-xl">🎤</span>
//             )}
//           </button>

//           <div className="relative flex-1">
//             <input
//               type="text"
//               value={userInput}
//               onChange={(e) => setUserInput(e.target.value)}
//               placeholder="Type your request..."
//               className="w-full pl-5 pr-12 py-3 bg-gray-100 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 text-gray-800 transition-all shadow-inner"
//             />
//             <button
//               type="submit"
//               className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-blue-600 hover:text-blue-800 transition-colors"
//             >
//               <span className="text-2xl font-bold">➤</span>
//             </button>
//           </div>
//         </form>
//       </div>

//       <style jsx>{`
//         .custom-scrollbar::-webkit-scrollbar {
//           width: 4px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-track {
//           background: transparent;
//         }
//         .custom-scrollbar::-webkit-scrollbar-thumb {
//           background: #e2e8f0;
//           border-radius: 10px;
//         }
//       `}</style>
//     </div>
//   );
// }