// cSpell:disable
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function ParamedicChecklistForm() {
  const navigate = useNavigate();
  const location = useLocation();

  // Data structure updated to reflect the Paramedic Checklist
  const [checklistData] = useState(location.state?.formData || [
    { item: "ACRc", type: "ACR Completion", desc: "Number of ACRs/PCRs that are unfinished", status: "BAD", issues: "2", notes: "Each must be completed with 24 hours of call completion" },
    { item: "ACEr", type: "ACE Response", desc: "Number of ACE reviews requireing comment", status: "GOOD", issues: "0", notes: "Complete outstanding within 1 week of BH review" },
    { item: "CERT-DL", type: "Drivers License", desc: "Drivers License Validity", status: "GOOD", issues: "0", notes: "Drivers License Status" },
    { item: "CERT-Va", type: "Vaccinations", desc: "Required vaccinations up to date", status: "BAD", issues: "1", notes: "Vaccination Status as per guidelines" },
    { item: "CERT-CE", type: "Education", desc: "Continuous Education Status", status: "GOOD", issues: "0", notes: "CME outstanding" },
    { item: "UNIF", type: "Uniform", desc: "Uniform credits", status: "GOOD", issues: "5", notes: "Available Uniform order Credits" },
    { item: "CRIM", type: "CRC", desc: "Criminal Record Check", status: "GOOD", issues: "0", notes: "Criminal Issue Free" },
    { item: "ACP", type: "ACP Status", desc: "If ACP, Cert Valid", status: "GOOD", issues: "0", notes: "ACP Status is good if ACP" },
    { item: "VAC", type: "Vaccation", desc: "Vaccation Requested and approved", status: "GOOD", issues: "0", notes: "Yearly vaccation approved" },
    { item: "MEALS", type: "Missed Meals", desc: "Missed Meal Claims", status: "GOOD", issues: "0", notes: "Missed Meal Claims outstanding" },
    { item: "OVER", type: "Overtime Req.", desc: "Overtime Requests outstanding", status: "BAD", issues: "1", notes: "Overtime claims outstanding" },
  ]);

  const emailRecipient = "abc@gmail.com";
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handlePDF = () => {
    const doc = new jsPDF("l", "mm", "a4"); // Landscape for wide table
    doc.setFontSize(16);
    doc.text("EffectiveAI Paramedic Services - Paramedic Checklist", 14, 15);
    doc.setFontSize(10);
    doc.text("Paramedic: ALL | Rev 20260225", 14, 22);
    
    const body = checklistData.map(row => [
      row.item, row.type, row.desc, row.status, row.issues, row.notes
    ]);

    autoTable(doc, {
      head: [["Item", "Type", "Description", "Status", "Issues", "Notes"]],
      body: body,
      startY: 30,
      theme: 'grid',
      headStyles: { fillColor: [29, 78, 216] },
      didParseCell: (data) => {
        if (data.section === 'body' && data.column.index === 3) {
          if (data.cell.raw === 'BAD') data.cell.styles.textColor = [220, 38, 38];
          if (data.cell.raw === 'GOOD') data.cell.styles.textColor = [22, 163, 74];
        }
      }
    });

    doc.save("Paramedic_Checklist.pdf");
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowPopup(true);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-sans">
      {/* HEADER */}
      <div className="bg-blue-700 text-white p-6 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold">Paramedic Checklist</h1>
            <p className="text-blue-100 text-sm mt-1 uppercase tracking-wider font-semibold">
              EffectiveAI Paramedic Services
            </p>
          </div>
          <div className="text-right text-xs text-blue-200">
            <p>Paramedic: ALL</p>
            <p>Rev 20260225</p>
          </div>
        </div>
      </div>

      {/* SUB-HEADER DESCRIPTION */}
      <div className="bg-white border-b p-4">
        <div className="max-w-6xl mx-auto text-gray-600 text-xs leading-relaxed italic">
          All items must be checked before the start of each shift. Any outstanding items must be addressed within the response guidelines as outlined in the paramedic practice guidelines.
        </div>
      </div>

      {/* TABLE CONTENT */}
      <div className="flex-1 overflow-hidden p-4">
        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 h-full flex flex-col">
          <div className="overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-100 sticky top-0 border-b">
                <tr>
                  <th className="p-3 text-[10px] font-bold text-gray-500 uppercase">Item</th>
                  <th className="p-3 text-[10px] font-bold text-gray-500 uppercase">Type</th>
                  <th className="p-3 text-[10px] font-bold text-gray-500 uppercase">Description</th>
                  <th className="p-3 text-[10px] font-bold text-gray-500 uppercase text-center">Status</th>
                  <th className="p-3 text-[10px] font-bold text-gray-500 uppercase text-center">Issues</th>
                  <th className="p-3 text-[10px] font-bold text-gray-500 uppercase">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {checklistData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3 text-sm font-mono font-bold text-blue-700">{row.item}</td>
                    <td className="p-3 text-sm text-gray-700">{row.type}</td>
                    <td className="p-3 text-xs text-gray-500">{row.desc}</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                        row.status === 'GOOD' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="p-3 text-sm text-center font-semibold text-gray-700">{row.issues}</td>
                    <td className="p-3 text-xs text-gray-600 italic">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* SIDE-BY-SIDE BUTTONS */}
      <div className="bg-white p-4 border-t border-gray-200">
        <div className="max-w-6xl mx-auto flex flex-row gap-4">
          <button
            onClick={() => navigate("/")}
            className="flex-1 bg-white border border-red-500 text-red-600 font-bold py-3 rounded-md hover:bg-red-50 transition uppercase text-xs tracking-widest"
          >
            Try Again
          </button>
          <button
            onClick={handlePDF}
            className="flex-1 bg-gray-800 text-white font-bold py-3 rounded-md hover:bg-gray-900 transition uppercase text-xs tracking-widest"
          >
            Print
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`flex-1 text-white font-bold py-3 rounded-md shadow-md transition uppercase text-xs tracking-widest ${
              loading ? "bg-green-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? "Processing..." : "Submit"}
          </button>
        </div>
      </div>

      {/* POPUP MODAL */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-2xl shadow-2xl text-center w-full max-w-sm border-t-8 border-green-600">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✓</div>
            <h2 className="text-2xl font-black text-gray-800 mb-2 tracking-tight">Success!</h2>
            <p className="text-gray-600 text-sm mb-6">
              Checklist has been emailed to <br />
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