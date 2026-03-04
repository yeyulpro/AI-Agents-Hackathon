import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function ShiftChangeFormPreview() {
  const navigate = useNavigate();
  const location = useLocation();

  const formData = location.state?.formData || {
    firstName: "",
    lastName: "",
    medicNumber: "",
    shiftDay: "",
    shiftStart: "",
    shiftEnd: "",
    requestedAction: "",
  };

  const [isSending, setIsSending] = useState(false);

  const handleSubmit = () => {
    setIsSending(true);

    setTimeout(() => {
      alert("Shift Change Request has been sent to the scheduling team!");
      navigate("/"); // Return to Home
    }, 1000);
  };

  const handleTryAgain = () => {
    navigate("/"); // Go back to Home
  };

  return (
    <div className="flex flex-col min-h-[100dvh] bg-gray-50">
      {/* Header */}
      <div className="py-6 px-4 bg-blue-700 text-center">
        <h1 className="text-3xl font-bold text-white">EAI</h1>
        <p className="text-sm text-blue-200 mt-1">EffectiveAI Inc.</p>
        <p className="text-base text-blue-100 mt-3 font-medium">
          EAI Ambulance Service &middot; Shift Change Request
        </p>
        {/* SCR statement on new line */}
        <p className="text-xs text-blue-100 mt-2">
          All Shift Change Requests (SCR) must be submitted below for approval. Requests are reviewed by the scheduling team and a confirmation will be sent to you.
        </p>
      </div>

      {/* Scrollable Form Preview */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Personal Info */}
        <div className="bg-white p-4 rounded-lg shadow space-y-4">
          <div>
            <label className="font-semibold text-sm block">First Name</label>
            <div className="mt-1 text-gray-700 w-full">{formData.firstName || "N/A"}</div>
          </div>

          <div>
            <label className="font-semibold text-sm block">Last Name</label>
            <div className="mt-1 text-gray-700 w-full">{formData.lastName || "N/A"}</div>
          </div>

          <div>
            <label className="font-semibold text-sm block">Medic Number</label>
            <div className="mt-1 text-gray-700 w-full">{formData.medicNumber || "N/A"}</div>
          </div>
        </div>

        {/* Shift Info */}
        <div className="bg-white p-4 rounded-lg shadow space-y-4">
          <div>
            <label className="font-semibold text-sm block">Shift Day</label>
            <div className="mt-1 text-gray-700 w-full">{formData.shiftDay || "N/A"}</div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="font-semibold text-sm block">Shift Start</label>
              <div className="mt-1 text-gray-700 w-full">{formData.shiftStart || "N/A"}</div>
            </div>
            <div className="flex-1">
              <label className="font-semibold text-sm block">Shift End</label>
              <div className="mt-1 text-gray-700 w-full">{formData.shiftEnd || "N/A"}</div>
            </div>
          </div>

          <div>
            <label className="font-semibold text-sm block">Requested Action</label>
            <div className="mt-1 text-gray-700 w-full">{formData.requestedAction || "N/A"}</div>
          </div>
        </div>
      </div>

      {/* Bottom Buttons */}
      <div className="flex flex-col sm:flex-row justify-between px-4 py-4 bg-white border-t shadow-md gap-2">
        <button
          onClick={handleTryAgain}
          className="flex-1 px-4 py-3 bg-red-500 text-white rounded-full text-sm shadow hover:bg-red-600 transition"
        >
          Try Again
        </button>

        <button
          onClick={handleSubmit}
          disabled={isSending}
          className={`flex-1 px-4 py-3 bg-green-600 text-white rounded-full text-sm shadow hover:bg-green-700 transition ${
            isSending ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {isSending ? "Sending..." : "Submit Request"}
        </button>
      </div>
    </div>
  );
}