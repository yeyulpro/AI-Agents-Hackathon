// cSpell:disable
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
// Corrected the casing from "jsPDF" to "jspdf"
import jsPDF from "jspdf"; 
import autoTable from "jspdf-autotable";

export default function ShiftChangeForm() {
  const navigate = useNavigate();
  const location = useLocation();

  const formData = location.state?.formData || {
    "First Name": "",
    "Last Name": "",
    "Medic Number": "",
    "Shift Day": "",
    "Shift Start": "",
    "Shift End": "",
    "Requested Action": "Select an action…", 
  };

  const emailRecipient = "abc@gmail.com";
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handlePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("EAI Ambulance Service · Shift Change Request", 14, 15);
    doc.setFontSize(10);
    doc.text("All Shift Change Requests (SCR) must be submitted below for approval.", 14, 22);

    const rows = Object.entries(formData).map(([key, value]) => [key, value]);
    autoTable(doc, {
      head: [["Field", "Information"]],
      body: rows,
      startY: 30,
      theme: 'striped',
      headStyles: { fillColor: [29, 78, 216] } 
    });

    doc.save("Shift_Change_Request.pdf");
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowPopup(true);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-sans text-gray-900">
      
      {/* HEADER SECTION */}
      <div className="bg-blue-700 text-white p-6 shadow-md">
        <div className="max-w-3xl mx-auto text-center sm:text-left">
          <h1 className="text-xl font-bold italic mb-3">
            EAI Ambulance Service &middot; Shift Change Request
          </h1>
          <p className="text-sm leading-relaxed text-blue-50">
            All Shift Change Requests (SCR) must be submitted below for approval. 
            Requests are reviewed by the scheduling team and a confirmation will be sent to you.
          </p>
        </div>
      </div>

      {/* FORM PREVIEW CONTENT */}
      <div className="flex-1 overflow-hidden p-4">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm border border-gray-200 h-full flex flex-col">
          <div className="p-4 border-b bg-gray-50 text-center">
            <h2 className="text-xs font-bold text-gray-700 uppercase tracking-widest">
              Review Request Details
            </h2>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="space-y-4">
              {Object.entries(formData).map(([key, value]) => (
                <div key={key} className="flex flex-col sm:flex-row sm:border-b border-gray-100 py-3">
                  <span className="sm:w-1/3 text-gray-500 text-[10px] uppercase font-bold mb-1 sm:mb-0">
                    {key}
                  </span>
                  <span className="sm:w-2/3 text-gray-900 font-medium text-sm">
                    {value || <span className="text-gray-300 italic text-xs">Pending entry...</span>}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SIDE-BY-SIDE ACTION BUTTONS */}
      <div className="bg-white p-4 border-t border-gray-200">
        <div className="max-w-3xl mx-auto flex flex-row items-center gap-2">
          <button
            onClick={() => navigate("/")}
            className="flex-1 bg-white border border-red-500 text-red-600 font-bold py-4 rounded-md hover:bg-red-50 transition uppercase text-[10px] tracking-tighter"
          >
            Try Again
          </button>

          <button
            onClick={handlePDF}
            className="flex-1 bg-gray-800 text-white font-bold py-4 rounded-md hover:bg-gray-900 transition uppercase text-[10px] tracking-tighter"
          >
            Print 
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`flex-1 text-white font-bold py-4 rounded-md shadow-md transition uppercase text-[10px] tracking-tighter ${
              loading ? "bg-green-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? "Sending..." : "Submit "}
          </button>
        </div>
      </div>

      {/* SUCCESS MODAL */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-2xl shadow-2xl text-center w-full max-w-sm border-t-8 border-green-600">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✓</div>
            <h2 className="text-2xl font-black text-gray-800 mb-2">Success!</h2>
            <p className="text-gray-600 text-sm mb-6">
              Your request has been sent to the scheduling team at <br />
              <span className="font-bold text-blue-600">{emailRecipient}</span>
            </p>
            <button
              onClick={() => navigate("/")}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md transition uppercase text-xs tracking-widest"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}