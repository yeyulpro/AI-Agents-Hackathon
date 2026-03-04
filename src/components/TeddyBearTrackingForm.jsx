import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function TeddyBearFormPreview() {
  const navigate = useNavigate();
  const location = useLocation();

  // AI-collected form data passed from Home
  const formData = location.state?.formData || {
    dateTime: new Date().toISOString().slice(0, 19).replace("T", " "),
    primaryMedic: { firstName: "", lastName: "", medicNumber: "" },
    secondMedic: { firstName: "", lastName: "", medicNumber: "" },
    recipient: { age: "", gender: "", type: "" },
  };

  const [isSending, setIsSending] = useState(false);

  const handleSubmit = () => {
    setIsSending(true);

    // Simulate email sending
    setTimeout(() => {
      alert("Form has been sent to abc@gmail.com!");
      navigate("/"); // Return to Home
    }, 1000);
  };

  const handleTryAgain = () => {
    navigate("/"); // Go back to Home
  };

  return (
    <div className="flex flex-col min-h-[100dvh] bg-gray-50">

      {/* Header */}
      <div className="py-6 px-4 bg-blue-700">
        <h2 className="text-xl font-bold text-white text-center">
          Teddy Bear Comfort Program
        </h2>
        <p className="text-sm text-blue-200 text-center mt-1">
          Emergency Medical Services — Patient Comfort Tracking
        </p>
      </div>

      {/* Scrollable Form Preview */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">

        {/* Date & Time */}
        <div className="bg-white p-3 rounded-lg shadow">
          <label className="font-semibold text-sm">Date & Time of Distribution</label>
          <div className="mt-1 text-gray-700">{formData.dateTime}</div>
        </div>

        {/* Primary Medic */}
        <div className="bg-white p-3 rounded-lg shadow space-y-2">
          <label className="font-semibold text-sm">Primary Medic (Required)</label>
          <div className="flex space-x-2">
            <div className="flex-1">
              <div className="text-gray-500 text-xs">First Name</div>
              <div className="mt-1 text-gray-700">{formData.primaryMedic.firstName || "N/A"}</div>
            </div>
            <div className="flex-1">
              <div className="text-gray-500 text-xs">Last Name</div>
              <div className="mt-1 text-gray-700">{formData.primaryMedic.lastName || "N/A"}</div>
            </div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Medic Number</div>
            <div className="mt-1 text-gray-700">{formData.primaryMedic.medicNumber || "N/A"}</div>
          </div>
        </div>

        {/* Second Medic */}
        <div className="bg-white p-3 rounded-lg shadow space-y-2">
          <label className="font-semibold text-sm">Second Medic (Optional)</label>
          <div className="flex space-x-2">
            <div className="flex-1">
              <div className="text-gray-500 text-xs">First Name</div>
              <div className="mt-1 text-gray-700">{formData.secondMedic.firstName || "N/A"}</div>
            </div>
            <div className="flex-1">
              <div className="text-gray-500 text-xs">Last Name</div>
              <div className="mt-1 text-gray-700">{formData.secondMedic.lastName || "N/A"}</div>
            </div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Medic Number</div>
            <div className="mt-1 text-gray-700">{formData.secondMedic.medicNumber || "N/A"}</div>
          </div>
        </div>

        {/* Teddy Bear Recipient */}
        <div className="bg-white p-3 rounded-lg shadow space-y-2">
          <label className="font-semibold text-sm">Teddy Bear Recipient</label>
          <div className="flex space-x-2">
            <div className="flex-1">
              <div className="text-gray-500 text-xs">Age</div>
              <div className="mt-1 text-gray-700">{formData.recipient.age || "N/A"}</div>
            </div>
            <div className="flex-1">
              <div className="text-gray-500 text-xs">Gender</div>
              <div className="mt-1 text-gray-700">{formData.recipient.gender || "N/A"}</div>
            </div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Recipient Type</div>
            <div className="mt-1 text-gray-700">{formData.recipient.type || "N/A"}</div>
          </div>
        </div>

      </div>

      {/* Bottom Buttons */}
      <div className="flex justify-between px-4 py-3 bg-white border-t shadow-md">
        <button
          onClick={handleTryAgain}
          className="flex-1 mr-2 px-4 py-3 bg-red-500 text-white rounded-full text-sm shadow hover:bg-red-600 transition"
        >
          Try Again
        </button>

        <button
          onClick={handleSubmit}
          disabled={isSending}
          className={`flex-1 ml-2 px-4 py-3 bg-green-600 text-white rounded-full text-sm shadow hover:bg-green-700 transition ${
            isSending ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {isSending ? "Sending..." : "OK"}
        </button>
      </div>

    </div>
  );
}