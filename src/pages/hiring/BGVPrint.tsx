import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft, Loader2, Check } from 'lucide-react';
import { bgvApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';

export default function BGVPrint() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchDetail(id);
    }, [id]);

    const fetchDetail = async (bgvId: string) => {
        try {
            const res = await bgvApi.getById(bgvId);
            setData(res);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load BGV details');
            navigate('/hiring/step-8');
        } finally {
            setLoading(false);
        }
    };

    const handlePrint = () => {
        window.print();
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-[#0d3c68]" />
                <p className="text-slate-500 font-medium">Loading BGV details...</p>
            </div>
        );
    }

    if (!data) return <div className="p-10 text-center text-red-500">Data not found</div>;

    const isRequest = data.type === 'request';

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header - Hidden on print */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins">BGV {isRequest ? 'REQUEST' : 'REPORT'} VIEW</h1>
            </div>

            {/* Controls - Hidden on print */}
            <div className="flex items-center justify-between no-print mb-4">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-600 hover:text-[#0d3c68] font-bold text-[10px] transition-colors"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    BACK TO LIST
                </button>
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 bg-[#0d3c68] text-white px-5 py-1.5 rounded-[2px] shadow-sm hover:bg-[#0a2e50] font-bold text-[10px] transition-all"
                >
                    <Printer className="h-3.5 w-3.5" />
                    PRINT {isRequest ? 'REQUEST' : 'REPORT'}
                </button>
            </div>

            {/* Printable Sheet */}
            <div className="max-w-[900px] mx-auto bg-white shadow-lg print:shadow-none p-4 print:p-0 min-h-[1050px] print:border-[5mm] print:border-white print:border-solid">
                <div className="print:p-[7mm] print:border-2 print:border-transparent">
                    {/* Header Image or Custom Header */}
                    <div className="mb-4">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain" />
                    </div>

                    {/* Title Section */}
                    <div className="border-b-2 border-slate-900 pb-1 mb-4 flex justify-between items-end">
                        <h1 className="text-xl font-bold text-[#ed7d31] tracking-wider uppercase">
                            {isRequest ? 'BGV REQUEST FORM' : 'BGV FINAL REPORT'}
                        </h1>
                        <span className="text-[10px] font-bold text-slate-600 underline">
                            ({isRequest ? 'Background Verification Request Form' : 'Verification Summary Report'})
                        </span>
                    </div>

                    {isRequest ? (
                        <>
                            {/* SECTION A: CANDIDATE DETAILS */}
                            <section className="mb-4">
                                <h3 className="text-[12px] font-black text-slate-900 mb-2 uppercase tracking-wide border-b-2 border-slate-900 pb-0.5">A. Candidate Details</h3>
                                <div className="grid grid-cols-2 gap-y-1.5 gap-x-12 px-1">
                                    <DetailField label="Full Name" value={data.fullName} rowStyle />
                                    <DetailField label="Joining Date" value={data.joiningDate ? new Date(data.joiningDate).toLocaleDateString() : ''} rowStyle />
                                    <DetailField label="Position For" value={data.positionFor} rowStyle />
                                    <DetailField label="Home No." value={data.homeNo} rowStyle />
                                    <DetailField label="Department" value={data.department} rowStyle />
                                    <DetailField label="Alternate No." value={data.alternateNo} rowStyle />
                                    <DetailField label="Email ID" value={data.emailId} rowStyle />
                                    <DetailField label="Mobile No." value={data.mobileNo} rowStyle />

                                    <DetailField label="Current Address" value={data.currentAddress} rowStyle />
                                    <DetailField label="State" value={data.currentState} rowStyle />
                                    <DetailField label="City & Pin Code" value={data.currentCityPin} rowStyle />
                                    <DetailField label="Country" value={data.currentCountry || 'Bharat'} rowStyle />

                                    <DetailField label="Permanent Address" value={data.permanentAddress} rowStyle />
                                    <DetailField label="State" value={data.permanentState} rowStyle />
                                    <DetailField label="City & Pin Code" value={data.permanentCityPin} rowStyle />
                                    <DetailField label="Country" value={data.permanentCountry || 'Bharat'} rowStyle />
                                </div>
                            </section>

                            <div className="border-t border-slate-200 my-4"></div>

                            {/* SECTION B: DOCUMENTS */}
                            <section className="mb-4">
                                <h3 className="text-[12px] font-black text-slate-900 mb-2 uppercase tracking-wide border-b-2 border-slate-900 pb-0.5">
                                    B. Documents Submitted for Verification <span className="text-[9px] lowercase font-normal italic">(Please tick ✓ (HR to complete))</span>
                                </h3>
                                <div className="grid grid-cols-3 gap-x-6 gap-y-1.5 px-2">
                                    <CheckboxField label="Aadhaar Card" checked={data.docs?.aadhaarCard} />
                                    <CheckboxField label="PAN Card" checked={data.docs?.panCard} />
                                    <CheckboxField label="10th Marksheet" checked={data.docs?.marksheet10} />
                                    <CheckboxField label="12th Marksheet" checked={data.docs?.marksheet12} />
                                    <CheckboxField label="Graduation Certificate" checked={data.docs?.graduationCert} />
                                    <CheckboxField label="Post Graduate Certificate" checked={data.docs?.pgCert} />
                                    <CheckboxField label="Experience Certificates" checked={data.docs?.expCerts} />
                                    <CheckboxField label="Relieving Letter" checked={data.docs?.relievingLetter} />
                                    <CheckboxField label="Prev Appointment Letters" checked={data.docs?.prevApptLetters} />
                                    <CheckboxField label="Last 3 Months Salary Slips" checked={data.docs?.salarySlips3Months} />
                                    <CheckboxField label="Last 3 Months Bank Statements" checked={data.docs?.bankStatements3Months} />
                                    <CheckboxField label="Police Verification (if applicable)" checked={data.docs?.policeVerif} />
                                </div>
                            </section>

                            <div className="border-t border-slate-200 my-4"></div>

                            {/* SECTION C: REFERENCE CHECK DETAILS */}
                            <section className="mb-4">
                                <h3 className="text-[12px] font-black text-slate-900 mb-2 uppercase tracking-wide border-b-2 border-slate-900 pb-0.5">
                                    C. Reference Check Details <span className="text-[9px] lowercase font-normal italic">(To be completed by HR before final onboarding)</span>
                                </h3>
                                <div className="space-y-4 px-1">
                                    <div>
                                        <h4 className="text-[11px] font-black text-slate-800 uppercase mb-2">1. Reference 1 – Professional Reference</h4>
                                        <div className="grid grid-cols-2 gap-y-1.5 gap-x-12">
                                            <DetailField label="Name" value={data.ref1?.name} rowStyle />
                                            <DetailField label="Designation" value={data.ref1?.designation} rowStyle />
                                            <DetailField label="Duration Known" value={data.ref1?.durationKnown} rowStyle />
                                            <DetailField label="Relationship" value={data.ref1?.relationship} rowStyle />
                                            <DetailField label="Organization" value={data.ref1?.organization} rowStyle />
                                            <DetailField label="Mobile Number" value={data.ref1?.mobileNo} rowStyle />
                                            <DetailField label="Email ID" value={data.ref1?.emailId} fullWidth rowStyle />
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-[11px] font-black text-slate-800 uppercase mb-2">2. Reference 2 – Professional</h4>
                                        <div className="grid grid-cols-2 gap-y-1.5 gap-x-12">
                                            <DetailField label="Name" value={data.ref2?.name} rowStyle />
                                            <DetailField label="Designation" value={data.ref2?.designation} rowStyle />
                                            <DetailField label="Duration Known" value={data.ref2?.durationKnown} rowStyle />
                                            <DetailField label="Relationship" value={data.ref2?.relationship} rowStyle />
                                            <DetailField label="Organization" value={data.ref2?.organization} rowStyle />
                                            <DetailField label="Mobile Number" value={data.ref2?.mobileNo} rowStyle />
                                            <DetailField label="Email ID" value={data.ref2?.emailId} fullWidth rowStyle />
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <div className="print-page-break"></div>

                            {/* SECTION D: TYPE OF BGV */}
                            <section className="mb-4">
                                <h3 className="text-[12px] font-black text-slate-900 mb-2 uppercase tracking-wide border-b-2 border-slate-900 pb-0.5">D. Type of BGV Required</h3>
                                <div className="grid grid-cols-3 gap-x-6 gap-y-1.5 px-2">
                                    <CheckboxField label="ID Verification" checked={data.bgvType?.idVerification} />
                                    <CheckboxField label="Address Verification" checked={data.bgvType?.addressVerification} />
                                    <CheckboxField label="Complete BGV Package" checked={data.bgvType?.completePackage} />
                                    <CheckboxField label="Employment Verification" checked={data.bgvType?.employmentVerification} />
                                    <CheckboxField label="Police Verification" checked={data.bgvType?.policeVerification} />
                                    <CheckboxField label="Education Verification" checked={data.bgvType?.educationVerification} />
                                    <CheckboxField label="Reference Check" checked={data.bgvType?.referenceCheck} />
                                </div>
                            </section>

                            <div className="border-t border-slate-200 my-4"></div>

                            {/* SECTION E: HR CONFIRMATION */}
                            <section className="mb-4">
                                <h3 className="text-[12px] font-black text-slate-900 mb-2 uppercase tracking-wide border-b-2 border-slate-900 pb-0.5">E. HR Confirmation</h3>
                                <div className="grid grid-cols-2 gap-y-1.5 gap-x-12 px-1">
                                    <DetailField label="Requested By" value={data.requestedBy} rowStyle />
                                    <DetailField label="Request Date" value={data.requestDate ? new Date(data.requestDate).toLocaleDateString() : ''} rowStyle />
                                    <DetailField label="Designation" value={data.requestDesignation} rowStyle />
                                    <div className="grid grid-cols-[1fr,2fr] gap-4 text-[11px] items-end min-h-[1.5rem]">
                                        <span className="font-bold text-slate-900">Priority Level:</span>
                                        <div className="flex gap-4">
                                            <CheckboxField label="Normal" checked={data.priorityLevel === 'Normal'} />
                                            <CheckboxField label="Urgent" checked={data.priorityLevel === 'Urgent'} />
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* SECTION F: APPROVAL SECTION */}
                            <section className="mb-4">
                                <h3 className="text-[12px] font-black text-slate-900 mb-2 uppercase tracking-wide border-b-2 border-slate-900 pb-0.5">F. Approval Section</h3>
                                <div className="px-1 pt-1">
                                    <div className="grid grid-cols-[1.5fr,2fr,2fr,1.5fr] gap-4 text-[10px] font-bold uppercase pb-1 border-b border-slate-200">
                                        <span>Role</span>
                                        <span>Name</span>
                                        <span className="text-center">Signature</span>
                                        <span>Date</span>
                                    </div>
                                    <div className="space-y-0.5 mt-1">
                                        <ApprovalRow role="HR Manager" name={data.requestApprovals?.hrManager?.name} signature={data.requestApprovals?.hrManager?.signature} date={data.requestApprovals?.hrManager?.date} borderless />
                                        <ApprovalRow role="HOD" name={data.requestApprovals?.deptHead?.name} signature={data.requestApprovals?.deptHead?.signature} date={data.requestApprovals?.deptHead?.date} borderless />
                                        <ApprovalRow role="Director" name={data.requestApprovals?.director?.name} signature={data.requestApprovals?.director?.signature} date={data.requestApprovals?.director?.date} borderless />
                                    </div>
                                </div>
                            </section>
                        </>
                    ) : (
                        /* FINAL REPORT LAYOUT (MATCHING WORD DOCUMENT SCREENSHOTS) */
                        <>
                            {/* SECTION A: CANDIDATE SUMMARY */}
                            <section className="mb-4">
                                <div className="flex justify-between items-end mb-1 border-b-2 border-slate-900 pb-0.5">
                                    <h3 className="text-[12px] font-black text-slate-900 uppercase tracking-wide">A. Candidate Summary</h3>
                                    <div className="text-[8px] font-bold text-slate-500 italic uppercase">Field Details</div>
                                </div>
                                <div className="px-1 space-y-1 pt-2">
                                    <div className="grid grid-cols-[1fr,2fr] gap-4 text-[11px] font-bold border-b border-slate-100 pb-1">
                                        <span className="uppercase text-slate-700">Field</span>
                                        <span className="uppercase text-slate-700">Details</span>
                                    </div>
                                    <div className="space-y-1.5 pt-1">
                                        <DetailField label="Candidate Name" value={data.reportCandidateName} rowStyle />
                                        <DetailField label="Position" value={data.reportPosition} rowStyle />
                                        <DetailField label="Employee Code (if issued)" value={data.reportEmpCode} rowStyle />
                                        <DetailField label="Department" value={data.reportDepartment} rowStyle />
                                        <DetailField label="Date of Joining" value={data.reportDOJ ? new Date(data.reportDOJ).toLocaleDateString() : ''} rowStyle />
                                    </div>
                                </div>
                            </section>

                            {/* SECTION B: VERIFICATION RESULTS */}
                            <section className="mb-4">
                                <h3 className="text-[12px] font-black text-slate-900 mb-2 uppercase tracking-wide border-b-2 border-slate-900 pb-0.5">B. Verification Results</h3>

                                {/* 1. ID Verification */}
                                <div className="mb-3">
                                    <h4 className="text-[11px] font-black text-slate-800 uppercase mb-1">1. ID Verification</h4>
                                    <div className="flex gap-8 px-2 mb-1.5">
                                        <CheckboxField label="Verified" checked={data.verifResults?.id?.verified} />
                                        <CheckboxField label="Discrepancy Found" checked={data.verifResults?.id?.discrepancy} />
                                    </div>
                                    <div className="px-2">
                                        <DetailField label="Remarks" value={data.verifResults?.id?.remarks} fullWidth rowStyle />
                                    </div>
                                </div>

                                {/* 2. Address Verification */}
                                <div className="mb-3">
                                    <h4 className="text-[11px] font-black text-slate-800 uppercase mb-1">2. Address Verification</h4>
                                    <div className="flex gap-8 px-2 mb-1.5">
                                        <CheckboxField label="Verified" checked={data.verifResults?.address?.verified} />
                                        <CheckboxField label="Discrepancy Found" checked={data.verifResults?.address?.discrepancy} />
                                    </div>
                                    <div className="px-2">
                                        <DetailField label="Remarks" value={data.verifResults?.address?.remarks} fullWidth rowStyle />
                                    </div>
                                </div>

                                {/* 3. Education Verification */}
                                <div className="mb-3">
                                    <h4 className="text-[11px] font-black text-slate-800 uppercase mb-1">3. Education Verification</h4>
                                    <table className="w-full border-collapse border border-slate-900 text-[10px]">
                                        <thead className="bg-slate-50">
                                            <tr>
                                                <th className="border border-slate-900 p-1.5 text-left uppercase w-[30%]">Education</th>
                                                <th className="border border-slate-900 p-1.5 text-center uppercase w-[15%]">Verified</th>
                                                <th className="border border-slate-900 p-1.5 text-left uppercase">Remarks</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <ResultRow category="10th" status={data.verifResults?.education?.tenth?.verified} remarks={data.verifResults?.education?.tenth?.remarks} isPrintCheck p-1 />
                                            <ResultRow category="12th" status={data.verifResults?.education?.twelfth?.verified} remarks={data.verifResults?.education?.twelfth?.remarks} isPrintCheck p-1 />
                                            <ResultRow category="Graduation" status={data.verifResults?.education?.graduation?.verified} remarks={data.verifResults?.education?.graduation?.remarks} isPrintCheck p-1 />
                                            <ResultRow category="Post-Graduation" status={data.verifResults?.education?.postGrad?.verified} remarks={data.verifResults?.education?.postGrad?.remarks} isPrintCheck p-1 />
                                        </tbody>
                                    </table>
                                </div>

                                {/* 4. Employment Verification */}
                                <div className="mb-3">
                                    <h4 className="text-[11px] font-black text-slate-800 uppercase mb-1">4. Employment Verification</h4>
                                    <table className="w-full border-collapse border border-slate-900 text-[10px]">
                                        <thead className="bg-slate-50">
                                            <tr>
                                                <th className="border border-slate-900 p-1.5 text-left uppercase w-[30%]">Company</th>
                                                <th className="border border-slate-900 p-1.5 text-center uppercase w-[15%]">Verified</th>
                                                <th className="border border-slate-900 p-1.5 text-left uppercase">Remarks</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <ResultRow category="Previous Employer 1" status={data.verifResults?.employment?.employer1?.verified} remarks={data.verifResults?.employment?.employer1?.remarks} isPrintCheck p-1 />
                                            <ResultRow category="Previous Employer 2" status={data.verifResults?.employment?.employer2?.verified} remarks={data.verifResults?.employment?.employer2?.remarks} isPrintCheck p-1 />
                                        </tbody>
                                    </table>
                                </div>

                                {/* 5. Reference Check */}
                                <div className="mb-3">
                                    <h4 className="text-[11px] font-black text-slate-800 uppercase mb-1">5. Reference Check</h4>
                                    <div className="space-y-2 px-2">
                                        <div className="space-y-1">
                                            <div className="flex gap-4 items-center">
                                                <span className="text-[10px] font-bold min-w-[120px]">Reference 1 Outcome:</span>
                                                <div className="flex gap-6">
                                                    <CheckboxField label="Positive" checked={data.verifResults?.reference?.ref1?.outcome === 'Positive'} />
                                                    <CheckboxField label="Neutral" checked={data.verifResults?.reference?.ref1?.outcome === 'Neutral'} />
                                                    <CheckboxField label="Negative" checked={data.verifResults?.reference?.ref1?.outcome === 'Negative'} />
                                                </div>
                                            </div>
                                            <DetailField label="Comments" value={data.verifResults?.reference?.ref1?.comments} fullWidth rowStyle />
                                        </div>
                                        <div className="space-y-1">
                                            <div className="flex gap-4 items-center">
                                                <span className="text-[10px] font-bold min-w-[120px]">Reference 2 Outcome:</span>
                                                <div className="flex gap-6">
                                                    <CheckboxField label="Positive" checked={data.verifResults?.reference?.ref2?.outcome === 'Positive'} />
                                                    <CheckboxField label="Neutral" checked={data.verifResults?.reference?.ref2?.outcome === 'Neutral'} />
                                                    <CheckboxField label="Negative" checked={data.verifResults?.reference?.ref2?.outcome === 'Negative'} />
                                                </div>
                                            </div>
                                            <DetailField label="Comments" value={data.verifResults?.reference?.ref2?.comments} fullWidth rowStyle />
                                        </div>
                                    </div>
                                </div>

                                {/* 6. Criminal / Police Verification */}
                                <div className="mb-3">
                                    <h4 className="text-[11px] font-black text-slate-800 uppercase mb-1">6. Criminal / Police Verification</h4>
                                    <div className="flex gap-8 px-2 mb-1">
                                        <CheckboxField label="Clear" checked={data.verifResults?.criminal?.clear} />
                                        <CheckboxField label="Record Found" checked={data.verifResults?.criminal?.recordFound} />
                                    </div>
                                    <div className="px-2">
                                        <DetailField label="Details" value={data.verifResults?.criminal?.details} fullWidth rowStyle />
                                    </div>
                                </div>
                            </section>

                            {/* SECTION C: VERIFICATION SUMMARY */}
                            <section className="mb-4">
                                <h3 className="text-[12px] font-black text-slate-900 mb-2 uppercase tracking-wide border-b-2 border-slate-900 pb-0.5">C. Verification Summary</h3>
                                <div className="space-y-2 px-2">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-slate-800 uppercase">Overall Result:</p>
                                        <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                                            <CheckboxField label="Verified – Clear" checked={data.verifSummary?.overallResult === 'Verified – Clear'} />
                                            <CheckboxField label="Verified – Minor Observations" checked={data.verifSummary?.overallResult === 'Verified – Minor Observations'} />
                                            <CheckboxField label="Discrepancies Found" checked={data.verifSummary?.overallResult === 'Discrepancies Found'} />
                                            <CheckboxField label="Rejected – Major Issues" checked={data.verifSummary?.overallResult === 'Rejected – Major Issues'} />
                                        </div>
                                    </div>
                                    <DetailField label="HR Remark" value={data.verifSummary?.hrRemark} fullWidth rowStyle />
                                </div>
                            </section>

                            {/* SECTION D: FINAL APPROVAL */}
                            <section className="mt-6">
                                <h3 className="text-[12px] font-black text-slate-900 mb-2 uppercase tracking-wide border-b-2 border-slate-900 pb-0.5">D. Final Approval</h3>
                                <div className="px-1 pt-1">
                                    <div className="grid grid-cols-[1.5fr,2fr,2fr,1.5fr] gap-4 text-[10px] font-bold uppercase pb-1 border-b border-slate-200">
                                        <span>Role</span>
                                        <span>Name</span>
                                        <span className="text-center">Signature</span>
                                        <span>Date</span>
                                    </div>
                                    <div className="space-y-0.5 mt-1">
                                        <ApprovalRow role="HR Manager" name={data.reportApprovals?.hrManager?.name} signature={data.reportApprovals?.hrManager?.signature || data.requestApprovals?.hrManager?.signature} date={data.reportApprovals?.hrManager?.date} borderless />
                                        <ApprovalRow role="Director" name={data.reportApprovals?.director?.name} signature={data.reportApprovals?.director?.signature || data.requestApprovals?.director?.signature} date={data.reportApprovals?.director?.date} borderless />
                                    </div>
                                </div>
                            </section>
                        </>
                    )}

                    <div className="mt-4 text-[8px] text-slate-400 text-center border-t border-slate-100 pt-1 no-print">
                        This is a computer-generated document. System ID: {data._id}
                    </div>
                </div>
            </div>
            <style>{`
         @media print {
          @page { 
            size: A4; 
            margin: 0; 
          }
        
        * { 
            background: white !important;
            background-color: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
        }
        
        html, body { 
            background: white !important; 
            background-color: white !important;
            margin: 0 !important; 
            padding: 0 !important; 
        }
        
        .no-print { 
            display: none !important; 
        }
        
        .page-container { 
            background: white !important; 
            background-color: white !important;
            padding: 0 !important; 
            margin: 0 !important; 
            min-height: 100vh; 
        }
        
        .data-value {
            font-family: 'Inter', sans-serif !important;
            font-weight: 600 !important;
            color: #000 !important;
            background: transparent !important;
        }
        
        tr { 
            page-break-inside: avoid;
            background: transparent !important;
        }
        
        div, section, table, tbody, thead, td, th { 
            background: transparent !important;
            background-color: transparent !important;
        }
        
        /* Ensure checkboxes maintain white background */
        .w-3\.5, .bg-white {
            background: white !important;
            background-color: white !important;
        }
    }
            `}</style>
        </div>
    );
}

function DetailField({ label, value, fullWidth = false, colSpan = 1, rowStyle = false }: { label: string, value: string, fullWidth?: boolean, colSpan?: number, rowStyle?: boolean }) {
    if (rowStyle) {
        return (
            <div className={cn(
                "grid grid-cols-[1fr,2fr] gap-4 text-[11px] items-end min-h-[1.5rem]",
                fullWidth ? "col-span-2" : ""
            )}>
                <span className="font-bold text-slate-900 whitespace-nowrap">{label}</span>
                <span className="border-b border-black data-value px-1 italic">{value || ''}</span>
            </div>
        );
    }
    return (
        <div className={cn(
            "flex items-end gap-2 text-[11px] font-bold text-slate-900",
            fullWidth ? "col-span-2" : `col-span-${colSpan}`
        )}>
            <span className="whitespace-nowrap">{label}:</span>
            <span className="border-b border-black flex-1 px-2 data-value min-h-[15px] italic">{value || ''}</span>
        </div>
    );
}

function CheckboxField({ label, checked }: { label: string, checked: boolean }) {
    return (
        <div className="flex items-center gap-1.5">
            <div className={cn(
                "w-3 h-3 border border-black flex items-center justify-center rounded-[1px] transition-colors",
                checked ? "bg-black text-white" : "bg-white"
            )}>
                {checked && <span className="text-[9px] leading-none">✓</span>}
            </div>
            {label && <span className="text-[10px] font-bold text-slate-800">{label}</span>}
        </div>
    );
}

function ApprovalRow({ role, name, signature, date, borderless = false }: { role: string, name?: string, signature?: string, date?: string, borderless?: boolean }) {
    if (borderless) {
        return (
            <div className="grid grid-cols-[1.5fr,2fr,2fr,1.5fr] gap-4 items-end min-h-[2.2rem] py-0.5">
                <div className="text-[11px] font-bold uppercase text-slate-900">{role}</div>
                <div className="border-b border-black px-1 italic text-[11px] data-value min-h-[18px]">{name || ''}</div>
                <div className="border-b border-black px-1 italic text-[11px] data-value min-h-[18px] text-center">{signature || ''}</div>
                <div className="border-b border-black px-1 text-[11px] data-value min-h-[18px]">{date ? new Date(date).toLocaleDateString() : ''}</div>
            </div>
        );
    }
    return (
        <tr>
            <td className="border border-slate-900 p-1.5 font-bold uppercase">{role}</td>
            <td className="border border-slate-900 p-1.5 italic h-[2.5rem]">{name || ''}</td>
            <td className="border border-slate-900 p-1.5 text-center text-black font-medium italic min-w-[120px]">
                {signature ? signature : <span className="text-slate-200 font-normal">________________</span>}
            </td>
            <td className="border border-slate-900 p-1.5 font-medium">{date ? new Date(date).toLocaleDateString() : ''}</td>
        </tr>
    );
}

function ResultRow({ category, status, remarks, isPrintCheck = false }: { category: string, status: boolean, remarks: string, isPrintCheck?: boolean }) {
    return (
        <tr>
            <td className="border border-slate-900 p-1.5 font-bold">{category}</td>
            <td className="border border-slate-900 p-1.5 text-center">
                {isPrintCheck ? (
                    <div className="flex justify-center">
                        <CheckboxField label="" checked={status} />
                    </div>
                ) : (
                    <span className="font-black">{status === true ? 'V' : (status === false ? 'X' : '-')}</span>
                )}
            </td>
            <td className="border border-slate-900 p-1.5 italic">{remarks || ''}</td>
        </tr>
    );
}
