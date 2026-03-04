// cSpell:disable



//==================version with hard code = you can delete and use no-hardcode verion
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function Checklist() {
  const location = useLocation();
  const navigate = useNavigate();

  const formData = location.state?.formData || {};

  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);

  // ==============================
  // HARDCODED CHECKLIST TEMPLATE
  // ==============================

  const checklistTemplate = [
    {
      item: "ACRc",
      type: "ACR Completion",
      description: "Number of ACRs/PCRs that are unfinished",
      notes: "Each must be completed within 24 hours of call completion",
    },
    {
      item: "ACEr",
      type: "ACE Response",
      description: "Number of ACE reviews requiring comment",
      notes: "Complete outstanding within 1 week of BH review",
    },
    {
      item: "CERT-DL",
      type: "Drivers License",
      description: "Drivers License Validity",
      notes: "Drivers License Status",
    },
    {
      item: "CERT-Va",
      type: "Vaccinations",
      description: "Required vaccinations up to date",
      notes: "Vaccination Status as per guidelines",
    },
    {
      item: "CERT-CE",
      type: "Education",
      description: "Continuous Education Status",
      notes: "CME outstanding",
    },
    {
      item: "UNIF",
      type: "Uniform",
      description: "Uniform credits",
      notes: "Available Uniform order Credits",
    },
    {
      item: "CRIM",
      type: "CRC",
      description: "Criminal Record Check",
      notes: "Criminal Issue Free",
    },
    {
      item: "ACP",
      type: "ACP Status",
      description: "If ACP, Cert Valid",
      notes: "ACP Status is good if ACP",
    },
    {
      item: "VAC",
      type: "Vacation",
      description: "Vacation Requested and approved",
      notes: "Yearly vacation approved",
    },
    {
      item: "MEALS",
      type: "Missed Meals",
      description: "Missed Meal Claims",
      notes: "Missed Meal Claims outstanding",
    },
    {
      item: "OVER",
      type: "Overtime Req.",
      description: "Overtime Requests outstanding",
      notes: "Overtime claims outstanding",
    },
  ];

  // ==============================
  // AUTO STATUS LOGIC
  // ==============================

  const getStatus = (value) => {
    if (!value) return "GOOD";

    if (!isNaN(value)) {
      return Number(value) > 0 ? "BAD" : "GOOD";
    }

    const lower = value.toString().toLowerCase();
    if (lower.includes("no") || lower.includes("valid") || lower.includes("yes"))
      return "GOOD";

    return "BAD";
  };

  // ==============================
  // SEND EMAIL
  // ==============================

  const handleSubmit = async () => {
    try {
      setLoading(true);

      await fetch("/send-checklist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      setShowPopup(true);
    } catch (err) {
      alert("Email failed.");
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // PRINT PDF
  // ==============================

  const handlePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(14);
    doc.text("Paramedic Checklist", 14, 15);

    const rows = checklistTemplate.map((row) => {
      const response = formData[row.item] || "";
      return [
        row.item,
        row.type,
        row.description,
        getStatus(response),
        response,
        row.notes,
      ];
    });

    autoTable(doc, {
      head: [["Item", "Type", "Description", "Status", "Issues", "Notes"]],
      body: rows,
      startY: 25,
    });

    doc.save("Paramedic_Checklist.pdf");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="bg-white p-6 rounded-xl shadow-xl max-w-6xl mx-auto">

        <h1 className="text-2xl font-bold mb-2">
          Paramedic Checklist
        </h1>

        <p className="text-sm text-gray-600 mb-6">
          EffectiveAI Paramedic Services | Rev 20260225
        </p>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">Item</th>
                <th className="border p-2">Type</th>
                <th className="border p-2">Description</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Issues</th>
                <th className="border p-2">Notes</th>
              </tr>
            </thead>
            <tbody>
              {checklistTemplate.map((row) => {
                const response = formData[row.item] || "";
                const status = getStatus(response);

                return (
                  <tr key={row.item}>
                    <td className="border p-2">{row.item}</td>
                    <td className="border p-2">{row.type}</td>
                    <td className="border p-2">{row.description}</td>
                    <td className={`border p-2 font-bold ${status === "BAD" ? "text-red-600" : "text-green-600"}`}>
                      {status}
                    </td>
                    <td className="border p-2">{response}</td>
                    <td className="border p-2">{row.notes}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* BUTTONS */}
        <div className="grid grid-cols-3 gap-4 mt-8">

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-green-600 text-white py-2 rounded-md w-full"
          >
            {loading ? "Sending..." : "OK"}
          </button>

          <button
            onClick={() => navigate("/")}
            className="bg-red-500 text-white py-2 rounded-md w-full"
          >
            Try Again
          </button>

          <button
            onClick={handlePDF}
            className="bg-gray-800 text-white py-2 rounded-md w-full"
          >
            Print
          </button>

        </div>
      </div>

      {/* POPUP */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow-xl text-center">
            <p className="text-lg font-semibold mb-4">
              Checklist Successfully Submitted
            </p>
            <button
              onClick={() => {
                setShowPopup(false);
                navigate("/");
              }}
              className="bg-blue-600 text-white px-6 py-2 rounded-md"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}



// // ============== Version without hard code
// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";

// export default function Checklist() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   // Data passed from <Home/>
//   const formData = location.state?.formData || {};

//   const [showPopup, setShowPopup] = useState(false);
//   const [loading, setLoading] = useState(false);

//   // ============================
//   // AUTO STATUS LOGIC
//   // ============================

//   const getStatus = (value) => {
//     if (!value) return "GOOD";

//     if (!isNaN(value)) {
//       return Number(value) > 0 ? "BAD" : "GOOD";
//     }

//     const lower = value.toString().toLowerCase();
//     if (
//       lower.includes("yes") ||
//       lower.includes("valid") ||
//       lower.includes("approved") ||
//       lower.includes("no issues")
//     ) {
//       return "GOOD";
//     }

//     return "BAD";
//   };

//   // ============================
//   // SEND EMAIL
//   // ============================

//   const handleSubmit = async () => {
//     try {
//       setLoading(true);

//       await fetch("/send-checklist", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       setShowPopup(true);
//     } catch (err) {
//       alert("Failed to send email.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ============================
//   // PRINT PDF
//   // ============================

//   const handlePDF = () => {
//     const doc = new jsPDF();

//     doc.setFontSize(16);
//     doc.text("Paramedic Checklist", 14, 15);

//     const rows = Object.entries(formData).map(([key, value]) => [
//       key,
//       getStatus(value),
//       value,
//     ]);

//     autoTable(doc, {
//       head: [["Item", "Status", "Response"]],
//       body: rows,
//       startY: 25,
//     });

//     doc.save("Paramedic_Checklist.pdf");
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">

//       <div className="bg-white p-6 rounded-xl shadow-xl max-w-5xl mx-auto">

//         <h1 className="text-2xl font-bold mb-6">
//           Paramedic Checklist Review
//         </h1>

//         {/* TABLE */}
//         <div className="overflow-x-auto">
//           <table className="w-full border border-gray-300 text-sm">
//             <thead className="bg-gray-200">
//               <tr>
//                 <th className="border p-2">Item</th>
//                 <th className="border p-2">Status</th>
//                 <th className="border p-2">Response</th>
//               </tr>
//             </thead>
//             <tbody>
//               {Object.entries(formData).map(([key, value]) => {
//                 const status = getStatus(value);

//                 return (
//                   <tr key={key}>
//                     <td className="border p-2 font-medium">{key}</td>
//                     <td
//                       className={`border p-2 font-bold ${
//                         status === "BAD"
//                           ? "text-red-600"
//                           : "text-green-600"
//                       }`}
//                     >
//                       {status}
//                     </td>
//                     <td className="border p-2">{value}</td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>

//         {/* BUTTONS */}
//         <div className="grid grid-cols-3 gap-4 mt-8">

//           <button
//             onClick={handleSubmit}
//             disabled={loading}
//             className="bg-green-600 text-white py-2 rounded-md w-full"
//           >
//             {loading ? "Sending..." : "OK"}
//           </button>

//           <button
//             onClick={() => navigate("/")}
//             className="bg-red-500 text-white py-2 rounded-md w-full"
//           >
//             Try Again
//           </button>

//           <button
//             onClick={handlePDF}
//             className="bg-gray-800 text-white py-2 rounded-md w-full"
//           >
//             Print
//           </button>

//         </div>
//       </div>

//       {/* SUCCESS POPUP */}
//       {showPopup && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-xl shadow-xl text-center">
//             <p className="text-lg font-semibold mb-4">
//               Checklist Successfully Submitted
//             </p>
//             <button
//               onClick={() => {
//                 setShowPopup(false);
//                 navigate("/");
//               }}
//               className="bg-blue-600 text-white px-6 py-2 rounded-md"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }