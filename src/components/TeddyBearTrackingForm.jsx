import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function TeddyBearFormPreview({ emailRecipient }) {
  const navigate = useNavigate();
  const location = useLocation();

  // AI-collected form data passed from Home
  const formData = location.state?.formData || {
    dateTime: "2026-02-09 21:31:22",
    primaryMedic: { firstName: "", lastName: "", medicNumber: "" },
    secondMedic: { firstName: "", lastName: "", medicNumber: "" },
    recipient: { age: "", gender: "", type: "" },
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleTryAgain = () => navigate("/");
  
  // Logic to trigger browser print (which allows Save as PDF)
  const handlePrint = () => {
    window.print();
  };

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
    <div className="flex flex-col min-h-[100dvh] bg-gray-100 font-sans">
      {/* Blue Header Section */}
      <div className="py-8 px-4 bg-[#1b5abd] text-white relative">
        <div className="flex justify-center items-center space-x-2 mb-2">
          <span>★</span>
          <span className="text-xl">⚖</span>
          <span>★</span>
        </div>
        <h2 className="text-2xl font-bold text-center uppercase tracking-wider">
          Teddy Bear Comfort Program
        </h2>
        <p className="text-xs text-blue-100 text-center mt-1 italic">
          Emergency Medical Services — Patient Comfort Tracking
        </p>
      </div>

      {/* Meta Bar */}
      <div className="bg-white border-b px-4 py-2 flex justify-between text-[10px] text-gray-400 font-medium">
        <span>Monday, February 9, 2026</span>
        <span>Form #TB-260209-3502</span>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 max-w-2xl mx-auto w-full">
        <div className="flex flex-col items-center space-y-4 py-4">
          <div className="flex items-center space-x-8">
             <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white text-4xl italic font-bold">EMS</div>
             <div className="w-20 h-20 flex items-center justify-center text-5xl">🧸</div>
          </div>
          <p className="text-gray-500 italic text-sm">"Providing comfort when it matters most"</p>
        </div>

        {/* DATE & TIME Section */}
        <section className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-[#e8f1ff] px-4 py-2 flex items-center border-b border-blue-200">
            <span className="mr-2 text-blue-600 text-lg">🕒</span>
            <h3 className="text-[#1b5abd] font-bold text-xs uppercase tracking-tight">Date & Time of Distribution</h3>
          </div>
          <div className="p-4">
            <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Date / Time</label>
            <div className="p-3 bg-gray-50 border rounded-md text-gray-800 font-mono text-sm">
              {formData.dateTime}
            </div>
          </div>
        </section>

        {/* PRIMARY MEDIC Section */}
        <section className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-[#e8f1ff] px-4 py-2 flex items-center border-b border-blue-200">
            <span className="mr-2 text-blue-600 text-lg">👤</span>
            <h3 className="text-[#1b5abd] font-bold text-xs uppercase tracking-tight">Primary Medic (Required)</h3>
          </div>
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">First Name <span className="text-red-500">*</span></label>
                <div className="p-3 bg-gray-50 border rounded-md text-gray-700 text-sm">{formData.primaryMedic.firstName || "Not provided"}</div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Last Name <span className="text-red-500">*</span></label>
                <div className="p-3 bg-gray-50 border rounded-md text-gray-700 text-sm">{formData.primaryMedic.lastName || "Not provided"}</div>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Medic Number <span className="text-red-500">*</span></label>
              <div className="p-3 bg-gray-50 border rounded-md text-gray-700 text-sm">{formData.primaryMedic.medicNumber || "e.g. 10452"}</div>
            </div>
          </div>
        </section>

        {/* SECOND MEDIC Section */}
        <section className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-[#e8f1ff] px-4 py-2 flex items-center border-b border-blue-200">
            <span className="mr-2 text-blue-600 text-lg">👤</span>
            <h3 className="text-[#1b5abd] font-bold text-xs uppercase tracking-tight">Second Medic (Optional)</h3>
          </div>
          <div className="p-4 space-y-4">
            <p className="text-[10px] text-gray-400 italic -mt-2">Complete only if a second medic is on the call.</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">First Name</label>
                <div className="p-3 bg-gray-50 border rounded-md text-gray-700 text-sm">{formData.secondMedic.firstName || "First name"}</div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Last Name</label>
                <div className="p-3 bg-gray-50 border rounded-md text-gray-700 text-sm">{formData.secondMedic.lastName || "Last name"}</div>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Medic Number</label>
              <div className="p-3 bg-gray-50 border rounded-md text-gray-700 text-sm">{formData.secondMedic.medicNumber || "e.g. 10453"}</div>
            </div>
          </div>
        </section>

        {/* RECIPIENT Section */}
        <section className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-8">
          <div className="bg-[#e8f1ff] px-4 py-2 flex items-center border-b border-blue-200">
            <span className="mr-2 text-blue-600 text-lg">💙</span>
            <h3 className="text-[#1b5abd] font-bold text-xs uppercase tracking-tight">Teddy Bear Recipient</h3>
          </div>
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Age</label>
                <div className="p-3 bg-gray-50 border rounded-md text-gray-700 text-sm">{formData.recipient.age || "Age"}</div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Gender</label>
                <div className="p-3 bg-gray-50 border rounded-md text-gray-700 text-sm">{formData.recipient.gender || "Select gender"}</div>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Recipient Type</label>
              <div className="p-3 bg-gray-50 border rounded-md text-gray-700 text-sm">{formData.recipient.type || "Select recipient type"}</div>
            </div>
          </div>
        </section>
      </div>

      {/* UPDATED Action Bar with Print (PDF) in the middle */}
      <div className="p-4 bg-white border-t flex space-x-2">
        <button
          onClick={handleTryAgain}
          className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-md font-bold uppercase text-[10px] tracking-widest hover:bg-gray-300 transition"
        >
          Try Again
        </button>
        
        <button
          onClick={handlePrint}
          className="flex-1 py-3 bg-gray-500 text-white rounded-md font-bold uppercase text-[10px] tracking-widest hover:bg-gray-600 transition"
        >
          Print 
        </button>

        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="flex-[2] py-3 bg-[#1b5abd] text-white rounded-md font-bold uppercase text-[10px] tracking-widest shadow-lg hover:bg-blue-800 transition disabled:opacity-50"
        >
          {isSubmitting ? "Processing..." : "Submit Record"}
        </button>
      </div>

      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50 p-6">
          <div className="bg-white rounded-xl p-8 max-w-sm w-full text-center shadow-2xl">
            <div className="text-5xl mb-4">🧸</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Record Submitted!</h3>
            <p className="text-gray-500 text-sm mb-6">
              Comfort tracking complete. The data has been sent to {emailRecipient || "the program coordinator"}.
            </p>
            <button
              onClick={closeModal}
              className="w-full py-3 bg-[#1b5abd] text-white rounded-lg font-bold uppercase text-xs tracking-widest"
            >
              Finish
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// import React, { useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";

// export default function TeddyBearFormPreview({ emailRecipient }) {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // AI-collected form data passed from Home
//   const formData = location.state?.formData || {
//     dateTime: new Date().toISOString().slice(0, 19).replace("T", " "),
//     primaryMedic: { firstName: "", lastName: "", medicNumber: "" },
//     secondMedic: { firstName: "", lastName: "", medicNumber: "" },
//     recipient: { age: "", gender: "", type: "" },
//   };

//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [showModal, setShowModal] = useState(false);

//   const handleTryAgain = () => {
//     navigate("/"); // Go back to Home
//   };

//   const handlePrint = () => {
//     window.print();
//   };

//   const handleSubmit = () => {
//     setIsSubmitting(true);

//     // Simulate form submission
//     setTimeout(() => {
//       setShowModal(true);
//       setIsSubmitting(false);
//     }, 1000);
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     navigate("/"); // Return to Home after modal is closed
//   };

//   return (
//     <div className="flex flex-col min-h-[100dvh] bg-gray-50">
//       {/* Header */}
//       <div className="py-6 px-4 bg-blue-700">
//         <h2 className="text-xl font-bold text-white text-center">
//           Teddy Bear Comfort Program
//         </h2>
//         <p className="text-sm text-blue-200 text-center mt-1">
//           Emergency Medical Services — Patient Comfort Tracking
//         </p>
//       </div>

//       {/* Scrollable Form Preview */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-4">
//         {/* Date & Time */}
//         <div className="bg-white p-3 rounded-lg shadow">
//           <label className="font-semibold text-sm">Date & Time of Distribution</label>
//           <div className="mt-1 text-gray-700">{formData.dateTime}</div>
//         </div>

//         {/* Primary Medic */}
//         <div className="bg-white p-3 rounded-lg shadow space-y-2">
//           <label className="font-semibold text-sm">Primary Medic (Required)</label>
//           <div className="flex space-x-2">
//             <div className="flex-1">
//               <div className="text-gray-500 text-xs">First Name</div>
//               <div className="mt-1 text-gray-700">{formData.primaryMedic.firstName || "N/A"}</div>
//             </div>
//             <div className="flex-1">
//               <div className="text-gray-500 text-xs">Last Name</div>
//               <div className="mt-1 text-gray-700">{formData.primaryMedic.lastName || "N/A"}</div>
//             </div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Medic Number</div>
//             <div className="mt-1 text-gray-700">{formData.primaryMedic.medicNumber || "N/A"}</div>
//           </div>
//         </div>

//         {/* Second Medic */}
//         <div className="bg-white p-3 rounded-lg shadow space-y-2">
//           <label className="font-semibold text-sm">Second Medic (Optional)</label>
//           <div className="flex space-x-2">
//             <div className="flex-1">
//               <div className="text-gray-500 text-xs">First Name</div>
//               <div className="mt-1 text-gray-700">{formData.secondMedic.firstName || "N/A"}</div>
//             </div>
//             <div className="flex-1">
//               <div className="text-gray-500 text-xs">Last Name</div>
//               <div className="mt-1 text-gray-700">{formData.secondMedic.lastName || "N/A"}</div>
//             </div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Medic Number</div>
//             <div className="mt-1 text-gray-700">{formData.secondMedic.medicNumber || "N/A"}</div>
//           </div>
//         </div>

//         {/* Teddy Bear Recipient */}
//         <div className="bg-white p-3 rounded-lg shadow space-y-2">
//           <label className="font-semibold text-sm">Teddy Bear Recipient</label>
//           <div className="flex space-x-2">
//             <div className="flex-1">
//               <div className="text-gray-500 text-xs">Age</div>
//               <div className="mt-1 text-gray-700">{formData.recipient.age || "N/A"}</div>
//             </div>
//             <div className="flex-1">
//               <div className="text-gray-500 text-xs">Gender</div>
//               <div className="mt-1 text-gray-700">{formData.recipient.gender || "N/A"}</div>
//             </div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Recipient Type</div>
//             <div className="mt-1 text-gray-700">{formData.recipient.type || "N/A"}</div>
//           </div>
//         </div>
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
//           {isSubmitting ? "Submitting..." : "Submit"}
//         </button>
//       </div>

//       {/* Modal */}
//       {showModal && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <div className="bg-white rounded-lg p-6 max-w-xs w-full text-center shadow-lg">
//             <h3 className="text-lg font-semibold mb-4">Form Sent!</h3>
//             <p className="mb-6">
//               The form has been emailed to {emailRecipient || "the designated recipient"}.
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

// export default function TeddyBearFormPreview() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // AI-collected form data passed from Home
//   const formData = location.state?.formData || {
//     dateTime: new Date().toISOString().slice(0, 19).replace("T", " "),
//     primaryMedic: { firstName: "", lastName: "", medicNumber: "" },
//     secondMedic: { firstName: "", lastName: "", medicNumber: "" },
//     recipient: { age: "", gender: "", type: "" },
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
//           Teddy Bear Comfort Program
//         </h2>
//         <p className="text-sm text-blue-200 text-center mt-1">
//           Emergency Medical Services — Patient Comfort Tracking
//         </p>
//       </div>

//       {/* Scrollable Form Preview */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-4">

//         {/* Date & Time */}
//         <div className="bg-white p-3 rounded-lg shadow">
//           <label className="font-semibold text-sm">Date & Time of Distribution</label>
//           <div className="mt-1 text-gray-700">{formData.dateTime}</div>
//         </div>

//         {/* Primary Medic */}
//         <div className="bg-white p-3 rounded-lg shadow space-y-2">
//           <label className="font-semibold text-sm">Primary Medic (Required)</label>
//           <div className="flex space-x-2">
//             <div className="flex-1">
//               <div className="text-gray-500 text-xs">First Name</div>
//               <div className="mt-1 text-gray-700">{formData.primaryMedic.firstName || "N/A"}</div>
//             </div>
//             <div className="flex-1">
//               <div className="text-gray-500 text-xs">Last Name</div>
//               <div className="mt-1 text-gray-700">{formData.primaryMedic.lastName || "N/A"}</div>
//             </div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Medic Number</div>
//             <div className="mt-1 text-gray-700">{formData.primaryMedic.medicNumber || "N/A"}</div>
//           </div>
//         </div>

//         {/* Second Medic */}
//         <div className="bg-white p-3 rounded-lg shadow space-y-2">
//           <label className="font-semibold text-sm">Second Medic (Optional)</label>
//           <div className="flex space-x-2">
//             <div className="flex-1">
//               <div className="text-gray-500 text-xs">First Name</div>
//               <div className="mt-1 text-gray-700">{formData.secondMedic.firstName || "N/A"}</div>
//             </div>
//             <div className="flex-1">
//               <div className="text-gray-500 text-xs">Last Name</div>
//               <div className="mt-1 text-gray-700">{formData.secondMedic.lastName || "N/A"}</div>
//             </div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Medic Number</div>
//             <div className="mt-1 text-gray-700">{formData.secondMedic.medicNumber || "N/A"}</div>
//           </div>
//         </div>

//         {/* Teddy Bear Recipient */}
//         <div className="bg-white p-3 rounded-lg shadow space-y-2">
//           <label className="font-semibold text-sm">Teddy Bear Recipient</label>
//           <div className="flex space-x-2">
//             <div className="flex-1">
//               <div className="text-gray-500 text-xs">Age</div>
//               <div className="mt-1 text-gray-700">{formData.recipient.age || "N/A"}</div>
//             </div>
//             <div className="flex-1">
//               <div className="text-gray-500 text-xs">Gender</div>
//               <div className="mt-1 text-gray-700">{formData.recipient.gender || "N/A"}</div>
//             </div>
//           </div>
//           <div>
//             <div className="text-gray-500 text-xs">Recipient Type</div>
//             <div className="mt-1 text-gray-700">{formData.recipient.type || "N/A"}</div>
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
//           {isSending ? "Sending..." : "OK"}
//         </button>
//       </div>

//     </div>
//   );
// }