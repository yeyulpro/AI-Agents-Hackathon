import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function EMSReportFormPreview({ emailRecipient }) {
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

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleTryAgain = () => navigate("/");
  const handlePrint = () => window.print();

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setShowModal(true);
      setIsSubmitting(false);
    }, 1000);
  };

  const closeModal = () => {
    setShowModal(false);
    navigate("/");
  };

  return (
    <div className="flex flex-col min-h-[100dvh] bg-gray-50 pb-24">
      {/* Header */}
      <div className="py-6 px-4 bg-[#1e3a5f] text-white">
        <div className="flex justify-center mb-2">
            <div className="bg-white p-1 rounded-full">
                <img src="/ems-logo.png" alt="EMS Logo" className="h-10 w-10" /> 
            </div>
        </div>
        <h2 className="text-xl font-bold text-center uppercase tracking-wide">
          EMS Occurrence Report
        </h2>
        <p className="text-xs text-blue-100 text-center mt-1">
          Meridian County Emergency Medical Services — Incident Documentation
        </p>
      </div>

      {/* Scrollable Form Preview */}
      <div className="flex-1 p-4 space-y-6 max-w-2xl mx-auto w-full">
        
        {/* INCIDENT OVERVIEW */}
        <section className="bg-white p-4 rounded shadow-sm border-t-4 border-blue-600">
          <h3 className="font-bold text-blue-800 text-sm mb-4 border-b pb-1 uppercase">Incident Overview</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Date</label>
              <div className="p-2 bg-gray-50 border rounded text-sm">{formData.incident.date || "MM/DD/YYYY"}</div>
            </div>
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Time</label>
              <div className="p-2 bg-gray-50 border rounded text-sm">{formData.incident.time || "--:--"}</div>
            </div>
          </div>
          <div className="mt-3">
            <label className="text-gray-500 text-[10px] uppercase font-bold">Call Number</label>
            <div className="p-2 bg-gray-50 border rounded text-sm">{formData.incident.callNumber || "N/A"}</div>
          </div>
          <div className="mt-3">
            <label className="text-gray-500 text-[10px] uppercase font-bold">Occurrence Type</label>
            <div className="p-2 bg-gray-50 border rounded text-sm">{formData.incident.occurrenceType || "Select Type"}</div>
          </div>
          <div className="mt-3">
            <label className="text-gray-500 text-[10px] uppercase font-bold">Occurrence Reference #</label>
            <div className="p-2 bg-gray-50 border rounded text-sm">{formData.incident.occurrenceReference || "N/A"}</div>
          </div>
          <div className="mt-3">
            <label className="text-gray-500 text-[10px] uppercase font-bold">Brief Description</label>
            <div className="p-2 bg-gray-50 border rounded text-sm">{formData.incident.briefDescription || "N/A"}</div>
          </div>
        </section>

        {/* CLASSIFICATION */}
        <section className="bg-white p-4 rounded shadow-sm border-t-4 border-blue-600">
          <h3 className="font-bold text-blue-800 text-sm mb-4 border-b pb-1 uppercase">Classification</h3>
          <div>
            <label className="text-gray-500 text-[10px] uppercase font-bold">Classification</label>
            <div className="p-2 bg-gray-50 border rounded text-sm">{formData.classification.classification || "Select Classification"}</div>
          </div>
          <div className="mt-3">
            <label className="text-gray-500 text-[10px] uppercase font-bold">Classification Details</label>
            <div className="p-2 bg-gray-50 border rounded text-sm min-h-[40px]">{formData.classification.details || "N/A"}</div>
          </div>
        </section>

        {/* SERVICE & VEHICLE */}
        <section className="bg-white p-4 rounded shadow-sm border-t-4 border-blue-600">
          <h3 className="font-bold text-blue-800 text-sm mb-4 border-b pb-1 uppercase">Service & Vehicle</h3>
          <div>
            <label className="text-gray-500 text-[10px] uppercase font-bold">Service</label>
            <div className="p-2 bg-gray-50 border rounded text-sm">{formData.serviceVehicle.service || "Select Service"}</div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-3">
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Vehicle #</label>
              <div className="p-2 bg-gray-50 border rounded text-sm">{formData.serviceVehicle.vehicleNumber || "N/A"}</div>
            </div>
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Vehicle Description</label>
              <div className="p-2 bg-gray-50 border rounded text-sm">{formData.serviceVehicle.vehicleDescription || "N/A"}</div>
            </div>
          </div>
        </section>

        {/* PERSONNEL */}
        <section className="bg-white p-4 rounded shadow-sm border-t-4 border-blue-600">
          <h3 className="font-bold text-blue-800 text-sm mb-4 border-b pb-1 uppercase">Personnel</h3>
          <div>
            <label className="text-gray-500 text-[10px] uppercase font-bold">Role</label>
            <div className="p-2 bg-gray-50 border rounded text-sm">{formData.personnel.role || "Select Role"}</div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-3">
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Role Description</label>
              <div className="p-2 bg-gray-50 border rounded text-sm">{formData.personnel.roleDescription || "N/A"}</div>
            </div>
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Badge #</label>
              <div className="p-2 bg-gray-50 border rounded text-sm">{formData.personnel.badgeNumber || "N/A"}</div>
            </div>
          </div>
          <div className="mt-3">
            <label className="text-gray-500 text-[10px] uppercase font-bold">Other Services Involved</label>
            <div className="flex gap-4 mt-1">
                <div className="flex items-center text-sm text-gray-700">
                    <input type="checkbox" checked={formData.personnel.otherServices.fire} readOnly className="mr-2" /> Fire Department
                </div>
                <div className="flex items-center text-sm text-gray-700">
                    <input type="checkbox" checked={formData.personnel.otherServices.police} readOnly className="mr-2" /> Police
                </div>
            </div>
          </div>
        </section>

        {/* REPORT DETAILS */}
        <section className="bg-white p-4 rounded shadow-sm border-t-4 border-blue-600">
          <h3 className="font-bold text-blue-800 text-sm mb-4 border-b pb-1 uppercase">Report Details</h3>
          <div className="space-y-4">
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Observation / Description of Event</label>
              <div className="p-2 bg-gray-50 border rounded text-sm min-h-[60px] whitespace-pre-wrap">{formData.reportDetails.observation || "No description provided."}</div>
            </div>
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Action Taken</label>
              <div className="p-2 bg-gray-50 border rounded text-sm min-h-[60px] whitespace-pre-wrap">{formData.reportDetails.actionTaken || "N/A"}</div>
            </div>
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Suggested Resolution</label>
              <div className="p-2 bg-gray-50 border rounded text-sm min-h-[60px] whitespace-pre-wrap">{formData.reportDetails.suggestedResolution || "N/A"}</div>
            </div>
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Management Notes</label>
              <div className="p-2 bg-gray-50 border rounded text-sm min-h-[60px] whitespace-pre-wrap">{formData.reportDetails.managementNotes || "N/A"}</div>
            </div>
          </div>
        </section>

        {/* SUBMISSION INFORMATION */}
        <section className="bg-white p-4 rounded shadow-sm border-t-4 border-blue-600">
          <h3 className="font-bold text-blue-800 text-sm mb-4 border-b pb-1 uppercase">Submission Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Requested By</label>
              <div className="p-2 bg-gray-50 border rounded text-sm">{formData.submission.requestedBy || "N/A"}</div>
            </div>
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Requested By — Details</label>
              <div className="p-2 bg-gray-50 border rounded text-sm">{formData.submission.requestedByDetails || "N/A"}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-3">
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Report Creator</label>
              <div className="p-2 bg-gray-50 border rounded text-sm">{formData.submission.reportCreator || "N/A"}</div>
            </div>
            <div>
              <label className="text-gray-500 text-[10px] uppercase font-bold">Creator — Details</label>
              <div className="p-2 bg-gray-50 border rounded text-sm">{formData.submission.creatorDetails || "N/A"}</div>
            </div>
          </div>
        </section>

      </div>

      {/* Bottom Buttons - Fixed */}
      <div className="fixed bottom-0 left-0 right-0 flex justify-between px-4 py-4 bg-white border-t shadow-[0_-2px_10px_rgba(0,0,0,0.05)] space-x-2">
        <button onClick={handleTryAgain} className="flex-1 px-4 py-3 bg-red-500 text-white rounded font-bold text-xs uppercase shadow hover:bg-red-600 transition">
          Try Again
        </button>
        <button onClick={handlePrint} className="flex-1 px-4 py-3 bg-gray-600 text-white rounded font-bold text-xs uppercase shadow hover:bg-gray-700 transition">
          Print
        </button>
        <button 
          onClick={handleSubmit} 
          disabled={isSubmitting}
          className={`flex-1 px-4 py-3 bg-[#1e3a5f] text-white rounded font-bold text-xs uppercase shadow hover:bg-blue-900 transition ${isSubmitting ? "opacity-50" : ""}`}
        >
          {isSubmitting ? "Submitting..." : "Submit Report"}
        </button>
      </div>

      {/* Modal Overlay */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50 p-4">
          <div className="bg-white rounded p-8 max-w-sm w-full text-center shadow-2xl border-t-8 border-green-500">
            <div className="text-green-500 text-5xl mb-4">✓</div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">Report Submitted</h3>
            <p className="text-sm text-gray-600 mb-6">
              The occurrence report has been successfully filed and emailed to <strong>{emailRecipient || "the supervisor"}</strong>.
            </p>
            <button onClick={closeModal} className="w-full py-3 bg-blue-700 text-white rounded font-bold uppercase text-sm tracking-widest hover:bg-blue-800">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


// import React, { useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";

// export default function EMSReportFormPreview({ emailRecipient }) {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // AI-collected form data passed from previous page
//   const formData = location.state?.formData || {
//     incident: {
//       date: "",
//       time: "",
//       callNumber: "",
//       occurrenceType: "",
//       occurrenceReference: "",
//       briefDescription: "",
//     },
//     classification: {
//       classification: "",
//       details: "",
//     },
//     serviceVehicle: {
//       service: "",
//       vehicleNumber: "",
//       vehicleDescription: "",
//     },
//     personnel: {
//       role: "",
//       roleDescription: "",
//       badgeNumber: "",
//       otherServices: { fire: false, police: false },
//     },
//     reportDetails: {
//       observation: "",
//       actionTaken: "",
//       suggestedResolution: "",
//       managementNotes: "",
//     },
//     submission: {
//       requestedBy: "",
//       requestedByDetails: "",
//       reportCreator: "",
//       creatorDetails: "",
//     },
//   };

//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [showModal, setShowModal] = useState(false);

//   // Go back to Home
//   const handleTryAgain = () => {
//     navigate("/");
//   };

//   // Print the form preview
//   const handlePrint = () => {
//     window.print();
//   };

//   // Submit the form (simulated)
//   const handleSubmit = () => {
//     setIsSubmitting(true);
//     setTimeout(() => {
//       setShowModal(true);
//       setIsSubmitting(false);
//     }, 1000);
//   };

//   // Close modal and navigate Home
//   const closeModal = () => {
//     setShowModal(false);
//     navigate("/");
//   };

//   return (
//     <div className="flex flex-col min-h-[100dvh] bg-gray-50">
//       {/* Header */}
//       <div className="py-6 px-4 bg-blue-700">
//         <h2 className="text-xl font-bold text-white text-center">
//           EMS Occurrence Report
//         </h2>
//         <p className="text-sm text-blue-200 text-center mt-1">
//           Meridian County Emergency Medical Services — Incident Documentation
//         </p>
//       </div>

//       {/* Scrollable Form Preview */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-4">
//         {/* Incident Overview */}
//         <div className="bg-white p-3 rounded-lg shadow space-y-2">
//           <h3 className="font-semibold text-sm">Incident Overview</h3>
//           <div className="grid grid-cols-2 gap-2">
//             <div>
//               <div className="text-gray-500 text-xs">Date</div>
//               <div className="mt-1 text-gray-700">{formData.incident.date || "N/A"}</div>
//             </div>
//             <div>
//               <div className="text-gray-500 text-xs">Time</div>
//               <div className="mt-1 text-gray-700">{formData.incident.time || "N/A"}</div>
//             </div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Call Number</div>
//             <div className="mt-1 text-gray-700">{formData.incident.callNumber || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Occurrence Type</div>
//             <div className="mt-1 text-gray-700">{formData.incident.occurrenceType || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Occurrence Reference #</div>
//             <div className="mt-1 text-gray-700">{formData.incident.occurrenceReference || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Brief Description</div>
//             <div className="mt-1 text-gray-700">{formData.incident.briefDescription || "N/A"}</div>
//           </div>
//         </div>

//         {/* ...include other sections (Classification, Service & Vehicle, Personnel, Report Details, Submission Information) */}
//         {/* You can reuse your previous JSX here */}

//       </div>

//       {/* Bottom Buttons */}
//       <div className="flex justify-between px-4 py-3 bg-white border-t shadow-md space-x-2">
//         <button
//           onClick={handleTryAgain}
//           className="flex-1 px-4 py-3 bg-red-500 text-white rounded-full text-sm shadow hover:bg-red-600 transition"
//         >
//           Try Again
//         </button>

//         <button
//           onClick={handlePrint}
//           className="flex-1 px-4 py-3 bg-gray-500 text-white rounded-full text-sm shadow hover:bg-gray-600 transition"
//         >
//           Print
//         </button>

//         <button
//           onClick={handleSubmit}
//           disabled={isSubmitting}
//           className={`flex-1 px-4 py-3 bg-green-600 text-white rounded-full text-sm shadow hover:bg-green-700 transition ${
//             isSubmitting ? "opacity-50 cursor-not-allowed" : ""
//           }`}
//         >
//           {isSubmitting ? "Submitting..." : "Submit Report"}
//         </button>
//       </div>

//       {/* Modal */}
//       {showModal && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-white rounded-lg p-6 max-w-xs w-full text-center shadow-lg">
//             <h3 className="text-lg font-semibold mb-4">Form Sent!</h3>
//             <p className="mb-6">
//               The report has been emailed to {emailRecipient || "the designated recipient"}.
//             </p>
//             <button
//               onClick={closeModal}
//               className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
//             >
//               OK
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }










// import React, { useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";

// export default function EMSReportFormPreview() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // AI-collected form data passed from previous page
//   const formData = location.state?.formData || {
//     incident: {
//       date: "",
//       time: "",
//       callNumber: "",
//       occurrenceType: "",
//       occurrenceReference: "",
//       briefDescription: "",
//     },
//     classification: {
//       classification: "",
//       details: "",
//     },
//     serviceVehicle: {
//       service: "",
//       vehicleNumber: "",
//       vehicleDescription: "",
//     },
//     personnel: {
//       role: "",
//       roleDescription: "",
//       badgeNumber: "",
//       otherServices: { fire: false, police: false },
//     },
//     reportDetails: {
//       observation: "",
//       actionTaken: "",
//       suggestedResolution: "",
//       managementNotes: "",
//     },
//     submission: {
//       requestedBy: "",
//       requestedByDetails: "",
//       reportCreator: "",
//       creatorDetails: "",
//     },
//   };

//   const [isSending, setIsSending] = useState(false);

//   const handleSubmit = () => {
//     setIsSending(true);

//     // Simulate email sending
//     setTimeout(() => {
//       alert("Form has been sent to abc@gmail.com!");
//       navigate("/"); // Return to Home
//     }, 1000);
//   };

//   const handleTryAgain = () => {
//     navigate("/"); // Go back to Home
//   };

//   return (
//     <div className="flex flex-col min-h-[100dvh] bg-gray-50">

//       {/* Header */}
//       <div className="py-6 px-4 bg-blue-700">
//         <h2 className="text-xl font-bold text-white text-center">
//           EMS Occurrence Report
//         </h2>
//         <p className="text-sm text-blue-200 text-center mt-1">
//           Meridian County Emergency Medical Services — Incident Documentation
//         </p>
//       </div>

//       {/* Scrollable Form Preview */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-4">

//         {/* Incident Overview */}
//         <div className="bg-white p-3 rounded-lg shadow space-y-2">
//           <h3 className="font-semibold text-sm">Incident Overview</h3>
//           <div className="grid grid-cols-2 gap-2">
//             <div>
//               <div className="text-gray-500 text-xs">Date</div>
//               <div className="mt-1 text-gray-700">{formData.incident.date || "N/A"}</div>
//             </div>
//             <div>
//               <div className="text-gray-500 text-xs">Time</div>
//               <div className="mt-1 text-gray-700">{formData.incident.time || "N/A"}</div>
//             </div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Call Number</div>
//             <div className="mt-1 text-gray-700">{formData.incident.callNumber || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Occurrence Type</div>
//             <div className="mt-1 text-gray-700">{formData.incident.occurrenceType || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Occurrence Reference #</div>
//             <div className="mt-1 text-gray-700">{formData.incident.occurrenceReference || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Brief Description</div>
//             <div className="mt-1 text-gray-700">{formData.incident.briefDescription || "N/A"}</div>
//           </div>
//         </div>

//         {/* Classification */}
//         <div className="bg-white p-3 rounded-lg shadow space-y-2">
//           <h3 className="font-semibold text-sm">Classification</h3>
//           <div>
//             <div className="text-gray-500 text-xs">Classification</div>
//             <div className="mt-1 text-gray-700">{formData.classification.classification || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Details</div>
//             <div className="mt-1 text-gray-700">{formData.classification.details || "N/A"}</div>
//           </div>
//         </div>

//         {/* Service & Vehicle */}
//         <div className="bg-white p-3 rounded-lg shadow space-y-2">
//           <h3 className="font-semibold text-sm">Service & Vehicle</h3>
//           <div>
//             <div className="text-gray-500 text-xs">Service</div>
//             <div className="mt-1 text-gray-700">{formData.serviceVehicle.service || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Vehicle #</div>
//             <div className="mt-1 text-gray-700">{formData.serviceVehicle.vehicleNumber || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Vehicle Description</div>
//             <div className="mt-1 text-gray-700">{formData.serviceVehicle.vehicleDescription || "N/A"}</div>
//           </div>
//         </div>

//         {/* Personnel */}
//         <div className="bg-white p-3 rounded-lg shadow space-y-2">
//           <h3 className="font-semibold text-sm">Personnel</h3>
//           <div>
//             <div className="text-gray-500 text-xs">Role</div>
//             <div className="mt-1 text-gray-700">{formData.personnel.role || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Role Description</div>
//             <div className="mt-1 text-gray-700">{formData.personnel.roleDescription || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Badge #</div>
//             <div className="mt-1 text-gray-700">{formData.personnel.badgeNumber || "N/A"}</div>
//           </div>
//           <div className="flex space-x-2 mt-1">
//             <div>
//               <input type="checkbox" checked={formData.personnel.otherServices.fire} readOnly /> 
//               <span className="ml-1 text-gray-700">Fire Department</span>
//             </div>
//             <div>
//               <input type="checkbox" checked={formData.personnel.otherServices.police} readOnly /> 
//               <span className="ml-1 text-gray-700">Police</span>
//             </div>
//           </div>
//         </div>

//         {/* Report Details */}
//         <div className="bg-white p-3 rounded-lg shadow space-y-2">
//           <h3 className="font-semibold text-sm">Report Details</h3>
//           <div>
//             <div className="text-gray-500 text-xs">Observation / Description of Event</div>
//             <div className="mt-1 text-gray-700">{formData.reportDetails.observation || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Action Taken</div>
//             <div className="mt-1 text-gray-700">{formData.reportDetails.actionTaken || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Suggested Resolution</div>
//             <div className="mt-1 text-gray-700">{formData.reportDetails.suggestedResolution || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Management Notes</div>
//             <div className="mt-1 text-gray-700">{formData.reportDetails.managementNotes || "N/A"}</div>
//           </div>
//         </div>

//         {/* Submission Information */}
//         <div className="bg-white p-3 rounded-lg shadow space-y-2">
//           <h3 className="font-semibold text-sm">Submission Information</h3>
//           <div>
//             <div className="text-gray-500 text-xs">Requested By</div>
//             <div className="mt-1 text-gray-700">{formData.submission.requestedBy || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Requested By — Details</div>
//             <div className="mt-1 text-gray-700">{formData.submission.requestedByDetails || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Report Creator</div>
//             <div className="mt-1 text-gray-700">{formData.submission.reportCreator || "N/A"}</div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Creator — Details</div>
//             <div className="mt-1 text-gray-700">{formData.submission.creatorDetails || "N/A"}</div>
//           </div>
//         </div>

//       </div>

//       {/* Bottom Buttons */}
//       <div className="flex justify-between px-4 py-3 bg-white border-t shadow-md">
//         <button
//           onClick={handleTryAgain}
//           className="flex-1 mr-2 px-4 py-3 bg-red-500 text-white rounded-full text-sm shadow hover:bg-red-600 transition"
//         >
//           Try Again
//         </button>

//         <button
//           onClick={handleSubmit}
//           disabled={isSending}
//           className={`flex-1 ml-2 px-4 py-3 bg-green-600 text-white rounded-full text-sm shadow hover:bg-green-700 transition ${
//             isSending ? "opacity-50 cursor-not-allowed" : ""
//           }`}
//         >
//           {isSending ? "Sending..." : "Submit Report"}
//         </button>
//       </div>

//     </div>
//   );
// }