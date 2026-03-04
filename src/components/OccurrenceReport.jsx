import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function EMSReportFormPreview() {
  const navigate = useNavigate();
  const location = useLocation();

  // AI-collected form data passed from previous page
  const formData = location.state?.formData || {
    incident: {
      date: "",
      time: "",
      callNumber: "",
      occurrenceType: "",
      occurrenceReference: "",
      briefDescription: "",
    },
    classification: {
      classification: "",
      details: "",
    },
    serviceVehicle: {
      service: "",
      vehicleNumber: "",
      vehicleDescription: "",
    },
    personnel: {
      role: "",
      roleDescription: "",
      badgeNumber: "",
      otherServices: { fire: false, police: false },
    },
    reportDetails: {
      observation: "",
      actionTaken: "",
      suggestedResolution: "",
      managementNotes: "",
    },
    submission: {
      requestedBy: "",
      requestedByDetails: "",
      reportCreator: "",
      creatorDetails: "",
    },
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
          EMS Occurrence Report
        </h2>
        <p className="text-sm text-blue-200 text-center mt-1">
          Meridian County Emergency Medical Services — Incident Documentation
        </p>
      </div>

      {/* Scrollable Form Preview */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">

        {/* Incident Overview */}
        <div className="bg-white p-3 rounded-lg shadow space-y-2">
          <h3 className="font-semibold text-sm">Incident Overview</h3>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="text-gray-500 text-xs">Date</div>
              <div className="mt-1 text-gray-700">{formData.incident.date || "N/A"}</div>
            </div>
            <div>
              <div className="text-gray-500 text-xs">Time</div>
              <div className="mt-1 text-gray-700">{formData.incident.time || "N/A"}</div>
            </div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Call Number</div>
            <div className="mt-1 text-gray-700">{formData.incident.callNumber || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Occurrence Type</div>
            <div className="mt-1 text-gray-700">{formData.incident.occurrenceType || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Occurrence Reference #</div>
            <div className="mt-1 text-gray-700">{formData.incident.occurrenceReference || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Brief Description</div>
            <div className="mt-1 text-gray-700">{formData.incident.briefDescription || "N/A"}</div>
          </div>
        </div>

        {/* Classification */}
        <div className="bg-white p-3 rounded-lg shadow space-y-2">
          <h3 className="font-semibold text-sm">Classification</h3>
          <div>
            <div className="text-gray-500 text-xs">Classification</div>
            <div className="mt-1 text-gray-700">{formData.classification.classification || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Details</div>
            <div className="mt-1 text-gray-700">{formData.classification.details || "N/A"}</div>
          </div>
        </div>

        {/* Service & Vehicle */}
        <div className="bg-white p-3 rounded-lg shadow space-y-2">
          <h3 className="font-semibold text-sm">Service & Vehicle</h3>
          <div>
            <div className="text-gray-500 text-xs">Service</div>
            <div className="mt-1 text-gray-700">{formData.serviceVehicle.service || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Vehicle #</div>
            <div className="mt-1 text-gray-700">{formData.serviceVehicle.vehicleNumber || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Vehicle Description</div>
            <div className="mt-1 text-gray-700">{formData.serviceVehicle.vehicleDescription || "N/A"}</div>
          </div>
        </div>

        {/* Personnel */}
        <div className="bg-white p-3 rounded-lg shadow space-y-2">
          <h3 className="font-semibold text-sm">Personnel</h3>
          <div>
            <div className="text-gray-500 text-xs">Role</div>
            <div className="mt-1 text-gray-700">{formData.personnel.role || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Role Description</div>
            <div className="mt-1 text-gray-700">{formData.personnel.roleDescription || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Badge #</div>
            <div className="mt-1 text-gray-700">{formData.personnel.badgeNumber || "N/A"}</div>
          </div>
          <div className="flex space-x-2 mt-1">
            <div>
              <input type="checkbox" checked={formData.personnel.otherServices.fire} readOnly /> 
              <span className="ml-1 text-gray-700">Fire Department</span>
            </div>
            <div>
              <input type="checkbox" checked={formData.personnel.otherServices.police} readOnly /> 
              <span className="ml-1 text-gray-700">Police</span>
            </div>
          </div>
        </div>

        {/* Report Details */}
        <div className="bg-white p-3 rounded-lg shadow space-y-2">
          <h3 className="font-semibold text-sm">Report Details</h3>
          <div>
            <div className="text-gray-500 text-xs">Observation / Description of Event</div>
            <div className="mt-1 text-gray-700">{formData.reportDetails.observation || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Action Taken</div>
            <div className="mt-1 text-gray-700">{formData.reportDetails.actionTaken || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Suggested Resolution</div>
            <div className="mt-1 text-gray-700">{formData.reportDetails.suggestedResolution || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Management Notes</div>
            <div className="mt-1 text-gray-700">{formData.reportDetails.managementNotes || "N/A"}</div>
          </div>
        </div>

        {/* Submission Information */}
        <div className="bg-white p-3 rounded-lg shadow space-y-2">
          <h3 className="font-semibold text-sm">Submission Information</h3>
          <div>
            <div className="text-gray-500 text-xs">Requested By</div>
            <div className="mt-1 text-gray-700">{formData.submission.requestedBy || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Requested By — Details</div>
            <div className="mt-1 text-gray-700">{formData.submission.requestedByDetails || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Report Creator</div>
            <div className="mt-1 text-gray-700">{formData.submission.reportCreator || "N/A"}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs">Creator — Details</div>
            <div className="mt-1 text-gray-700">{formData.submission.creatorDetails || "N/A"}</div>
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
          {isSending ? "Sending..." : "Submit Report"}
        </button>
      </div>

    </div>
  );
}