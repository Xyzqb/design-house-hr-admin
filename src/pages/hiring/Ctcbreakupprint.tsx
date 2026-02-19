import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Printer, ArrowLeft } from "lucide-react";

export default function CTCBreakupPrint() {
  const navigate = useNavigate();
  const location = useLocation();

  const data = location.state?.record;

  const handlePrint = () => window.print();

  // OPTIONAL: auto print on open
  // useEffect(() => {
  //   setTimeout(() => window.print(), 500);
  // }, []);

  if (!data) {
    return (
      <div className="p-10 text-center">
        <p className="font-bold text-red-500 mb-4">
          No data found. Please go back and try again.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mx-auto text-[#0d3c68] font-bold text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          BACK TO LIST
        </button>
      </div>
    );
  }

  const gross = parseFloat(data.monthlyGross) || 0;
  const basic = gross * 0.5;
  const hra = gross * 0.3;
  const otherAllowance = gross * 0.2;

  const employeePF = basic > 15000 ? 1800 : basic * 0.12;
  const employeeESI = gross <= 21000 ? gross * 0.0075 : 0;

  const employerPF = basic > 15000 ? 1800 : basic * 0.12;
  const employerESI = gross <= 21000 ? gross * 0.0325 : 0;

  const netTakeHome = gross - (employeePF + employeeESI);
  const annualCTC = gross * 12;

  const fmt = (n: number) =>
    n.toLocaleString("en-IN", { maximumFractionDigits: 0 });

  return (
    <div className="page-container bg-white min-h-screen">

      {/* Screen Controls */}
      <div className="no-print max-w-[900px] mx-auto px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-600 hover:text-[#0d3c68] font-bold text-[11px]"
        >
          <ArrowLeft className="h-4 w-4" />
          BACK TO LIST
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-[#0d3c68] text-white px-6 py-2 rounded-[2px] shadow-sm hover:bg-[#0a2e50] font-bold text-[11px]"
        >
          <Printer className="h-4 w-4" />
          PRINT CTC BREAKUP
        </button>
      </div>

      {/* A4 Sheet */}
      <div className="w-full flex justify-center pb-10 print:pb-0">
        <div className="w-[210mm] min-h-[297mm] bg-white shadow-xl print:shadow-none border border-slate-200 print:border-none">
          <div className="p-[12mm] print:p-[10mm]">

            {/* Header Image */}
            <div className="mb-6">
              <img
                src="/header.jpg"
                alt="Company Header"
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Title */}
            <div className="mb-5">
              <h1 className="text-[15px] font-bold text-[#c0392b] uppercase tracking-wide">
                SALARY STRUCTURE CONFIRMATION LETTER
              </h1>
              <div className="border-b border-slate-400 mt-1"></div>
            </div>

            {/* To & Date */}
            <div className="flex justify-between items-start mb-5">
              <div>
                <p className="text-[11px] font-bold text-slate-900">To,</p>
                <div className="border-b border-black w-56 mt-3 min-h-[1rem]"></div>
              </div>

              <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                <span>Date:</span>
                <span className="border-b border-black w-40 px-1 min-h-[1rem]">
                  {data.effectiveDate || ""}
                </span>
              </div>
            </div>

            {/* Subject */}
            <div className="mb-4">
              <p className="text-[11px] font-bold text-slate-900">
                Subject:{" "}
                <span className="underline">
                  Salary Structure Confirmation
                </span>
              </p>
            </div>

            {/* Body */}
            <div className="mb-5 space-y-3">
              <p className="text-[11px] text-slate-900 leading-relaxed">
                Dear{" "}
                <span className="font-bold">
                  {data.candidateName || "____________________"}
                </span>
                ,
              </p>

              <p className="text-[11px] text-slate-900 leading-relaxed text-justify">
                We are pleased to share your detailed{" "}
                <strong>Salary Structure / CTC Breakup</strong> for the position
                of{" "}
                <span className="font-bold">
                  {data.position || "____________________"}
                </span>{" "}
                at <strong>Design House India Pvt. Ltd.</strong>, effective from{" "}
                <span className="font-bold">
                  {data.effectiveDate || "____________________"}
                </span>
                .
              </p>

              <p className="text-[11px] text-slate-900 leading-relaxed text-justify">
                Your total monthly <strong>Cost-to-Company (CTC)</strong> is{" "}
                <strong>₹{fmt(gross)}</strong> and the breakup as per company
                salary policy and statutory norms is given below:
              </p>
            </div>

            {/* Monthly breakup */}
            <div className="mb-6">
              <h2 className="text-[11px] font-bold text-slate-900 border-t border-b border-slate-400 py-1.5 mb-4 uppercase tracking-wide">
                CTC BREAKUP (MONTHLY)
              </h2>

              <div className="grid grid-cols-2 gap-x-10 px-1">
                {/* Earnings */}
                <div>
                  <p className="text-[10.5px] font-bold text-slate-900 mb-2">
                    ● Earnings (Gross Salary: ₹{fmt(gross)})
                  </p>

                  <div className="space-y-2 pl-4">
                    <div className="flex justify-between text-[10.5px]">
                      <span>● Basic (50%):</span>
                      <span>₹{fmt(basic)}</span>
                    </div>
                    <div className="flex justify-between text-[10.5px]">
                      <span>● HRA (30%):</span>
                      <span>₹{fmt(hra)}</span>
                    </div>
                    <div className="flex justify-between text-[10.5px]">
                      <span>● Other Allowance (20%):</span>
                      <span>₹{fmt(otherAllowance)}</span>
                    </div>
                  </div>
                </div>

                {/* Deductions */}
                <div>
                  <p className="text-[10.5px] font-bold text-slate-900 mb-2">
                    ● Statutory Deductions (Employee)
                  </p>

                  <div className="space-y-2 pl-4">
                    <div className="flex justify-between text-[10.5px]">
                      <span>● Employee PF (12%):</span>
                      <span>₹{fmt(employeePF)}</span>
                    </div>

                    <div className="flex justify-between text-[10.5px]">
                      <span>● Employee ESI (0.75%):</span>
                      <span>₹{fmt(employeeESI)}</span>
                    </div>

                    <div className="flex justify-between text-[10.5px] font-bold pt-2 border-t border-slate-300 mt-2">
                      <span>● Net Take-Home Salary:</span>
                      <span>
                        ₹{fmt(netTakeHome)} <span className="font-medium">/ month</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Employer Contributions */}
            <div className="mb-6">
              <h2 className="text-[11px] font-bold text-slate-900 border-t border-b border-slate-400 py-1.5 mb-4 uppercase tracking-wide">
                Employer Contributions (Included in CTC)
              </h2>

              <div className="grid grid-cols-2 gap-x-10 px-1">
                <div className="flex justify-between text-[10.5px]">
                  <span>● Employer PF (12%):</span>
                  <span>₹{fmt(employerPF)}</span>
                </div>

                <div className="flex justify-between text-[10.5px]">
                  <span>● Employer ESI (3.25%):</span>
                  <span>₹{fmt(employerESI)}</span>
                </div>
              </div>
            </div>

            {/* Annual */}
            <div className="mb-8">
              <h2 className="text-[11px] font-bold text-slate-900 border-t border-slate-300 pt-2 mb-1 uppercase tracking-wide">
                Annual CTC
              </h2>
              <p className="text-[11px] font-bold text-slate-900">
                ₹{fmt(gross)} × 12 = ₹{fmt(annualCTC)} per annum
              </p>
            </div>

            {/* Acceptance */}
            <div className="mb-10 pt-4 border-t border-slate-300">
              <h2 className="text-[11px] font-bold text-slate-900 mb-4 uppercase tracking-wide">
                Employee Acceptance
              </h2>

              <p className="text-[11px] text-slate-900 leading-relaxed text-justify mb-10">
                I,{" "}
                <span className="font-bold px-4 border-b border-black">
                  {data.candidateName || "____________________"}
                </span>
                , hereby confirm that I have read, understood, and accepted the
                above Salary Structure as part of my employment with{" "}
                <strong>Design House India Pvt. Ltd.</strong>
              </p>

              <div className="grid grid-cols-2 gap-x-16 mt-10">
                <div>
                  <div className="border-t border-slate-900 pt-1">
                    <span className="text-[10.5px] font-bold text-slate-900">
                      Employee Signature:{" "}
                      <span className="border-b border-black inline-block w-48 ml-1"></span>
                    </span>
                  </div>
                </div>

                <div>
                  <div className="border-t border-slate-900 pt-1 text-right">
                    <span className="text-[10.5px] font-bold text-slate-900">
                      Signature Date:{" "}
                      <span className="border-b border-black inline-block w-36 ml-1"></span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Company Use */}
            <div className="pt-6 border-t-2 border-double border-slate-300">
              <h2 className="text-[10px] font-bold text-slate-500 mb-8 uppercase tracking-widest">
                For Company Use Only
              </h2>

              <div className="grid grid-cols-2 gap-x-16 mt-6">
                <div className="space-y-10">
                  <div className="border-t border-slate-900 pt-1">
                    <span className="text-[10.5px] font-bold text-slate-900">
                      HR Signature:{" "}
                      <span className="border-b border-black inline-block w-48 ml-1"></span>
                    </span>
                  </div>

                  <div className="border-t border-slate-900 pt-1">
                    <span className="text-[10.5px] font-bold text-slate-900">
                      Signatory Name:{" "}
                      <span className="border-b border-black inline-block w-44 ml-1"></span>
                    </span>
                  </div>
                </div>

                <div>
                  <div className="border-t border-slate-900 pt-1 text-right">
                    <span className="text-[10.5px] font-bold text-slate-900">
                      Signature Date:{" "}
                      <span className="border-b border-black inline-block w-36 ml-1"></span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          @page { size: A4; margin: 10mm; }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            box-sizing: border-box !important;
          }

          html, body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .no-print { display: none !important; }

          .page-container {
            padding: 0 !important;
            background: white !important;
          }
        }
          
      `}</style>
    </div>
  );
}
