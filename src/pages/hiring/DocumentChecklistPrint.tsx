import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';
import { documentChecklistApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';

export default function DocumentChecklistPrint() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchDetail(id);
    }, [id]);

    const fetchDetail = async (evId: string) => {
        try {
            const res = await documentChecklistApi.getById(evId);
            setData(res);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load checklist details');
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
                <p className="text-slate-500 font-medium">Loading document checklist...</p>
            </div>
        );
    }

    if (!data) return <div>Data not found</div>;

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header - Hidden on print */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-1 pt-1">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins">DOCUMENT CHECKLIST</h1>
            </div>

            {/* Controls - Hidden on print */}
            <div className="flex items-center justify-between no-print mb-3 pt-1">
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
                    PRINT CHECKLIST
                </button>
            </div>

            {/* Printable Sheet */}
            <div className="max-w-[800px] mx-auto bg-white shadow-lg print:shadow-none p-4 print:p-0 min-h-0 print:border-0 overflow-hidden">
                <div className="print:p-[5mm] text-black font-sans leading-tight">
                    {/* Header Image */}
                    <div className="mb-0">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain max-h-[100px]" />
                    </div>

                    {/* Title */}
                    <div className="border-b-[1pt] border-black pb-0.5 mb-2 flex justify-between items-end gap-2">
                        <h1 className="text-[14px] font-bold text-[#ed7d31] tracking-tight uppercase">DOCUMENT RECEIPT & VERIFICATION CHECKLIST</h1>
                        <span className="text-[10px] font-medium italic text-black whitespace-nowrap mb-0.5">
                            (To be completed during employee onboarding)
                        </span>
                    </div>

                    {/* Employee Details Section */}
                    <div className="mb-3">
                        <h3 className="text-[11px] font-bold text-black mb-1 uppercase tracking-tight">EMPLOYEE DETAILS</h3>

                        <div className="grid grid-cols-2 gap-x-6 px-1">
                            <div className="grid grid-cols-[80px_1fr] gap-2 mb-0.5">
                                <span className="text-[10px] font-bold underline">Field</span>
                                <span className="text-[10px] font-bold underline">Details</span>

                                <span className="text-[10px] font-medium">Employee Name</span>
                                <span className="border-b border-black text-[10px] font-semibold data-value px-1">{data.employeeName}</span>

                                <span className="text-[10px] font-medium">Designation</span>
                                <span className="border-b border-black text-[10px] font-semibold data-value px-1">{data.designation}</span>

                                <span className="text-[10px] font-medium">Department</span>
                                <span className="border-b border-black text-[10px] font-semibold data-value px-1">{data.department}</span>
                            </div>

                            <div className="grid grid-cols-[80px_1fr] gap-2 mb-0.5">
                                <span className="text-[10px] font-bold underline">Field</span>
                                <span className="text-[10px] font-bold underline">Details</span>

                                <span className="text-[10px] font-medium">Date of Joining</span>
                                <span className="border-b border-black text-[10px] font-semibold data-value px-1">{data.dateOfJoining ? new Date(data.dateOfJoining).toLocaleDateString('en-GB') : ''}</span>

                                <span className="text-[10px] font-medium">Work Location</span>
                                <span className="border-b border-black text-[10px] font-semibold data-value px-1">{data.workLocation}</span>

                                <span className="text-[10px] font-medium">Employee Code</span>
                                <span className="border-b border-black text-[10px] font-semibold data-value px-1">{data.employeeCode}</span>
                            </div>
                        </div>
                    </div>

                    {/* Document Submission Intro */}
                    <div className="mb-4 border-t border-black pt-4">
                        <p className="text-[11px]">
                            <span className="font-bold">B. DOCUMENT SUBMISSION (By Employee)</span> I <span className="font-bold border-b border-black px-4">{data.employeeName}</span> hereby submit the following documents for verification.
                        </p>
                    </div>

                    {/* Checklist Table */}
                    <div className="mb-4">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="border-b border-black">
                                    <th className="py-0.5 text-[10px] font-bold text-left w-8">No.</th>
                                    <th className="py-0.5 text-[10px] font-bold text-left">Document</th>
                                    <th className="py-0.5 text-[10px] font-bold text-center w-20">Submitted</th>
                                    <th className="py-0.5 text-[10px] font-bold text-center w-20">Verified</th>
                                    <th className="py-0.5 text-[10px] font-bold text-left w-56">Remarks</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.categories?.map((cat: any) => (
                                    <React.Fragment key={cat.title}>
                                        <tr className="border-t border-transparent">
                                            <td colSpan={5} className="pt-2 pb-0.5 text-[10px] font-bold text-black uppercase tracking-tight">
                                                {cat.title}
                                            </td>
                                        </tr>
                                        {cat.items.map((item: any, idx: number) => (
                                            <tr key={item._id || idx} className="text-[10px]">
                                                <td className="py-0.5 text-left">{idx + 1}</td>
                                                <td className="py-0.5 leading-none">{item.name}</td>
                                                <td className="py-0.5 text-center">
                                                    <div className="w-3.5 h-3.5 border border-black mx-auto bg-white flex items-center justify-center translate-y-[1px]">
                                                        {item.submitted ? <span className="text-[9px] font-bold">✓</span> : null}
                                                    </div>
                                                </td>
                                                <td className="py-0.5 text-center">
                                                    <div className="w-3.5 h-3.5 border border-black mx-auto bg-white flex items-center justify-center translate-y-[1px]">
                                                        {item.verified ? <span className="text-[9px] font-bold">✓</span> : null}
                                                    </div>
                                                </td>
                                                <td className="py-0.5">
                                                    <div className="border-b border-black w-full min-h-[14px] data-value italic px-1 leading-none py-0.5">
                                                        {item.remarks}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </React.Fragment>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Declaration Sections - Matching Word Layout */}
                    <div className="mt-4 border-t border-black pt-2 declarations-section">
                        {/* Employee Declaration */}
                        <section className="mb-6">
                            <h3 className="text-[11px] font-bold mb-1 uppercase">C. EMPLOYEE DECLARATION</h3>
                            <p className="text-[10px] mb-6">
                                I declare that the information and documents submitted by me are true, correct and complete.
                            </p>

                            <div className="space-y-4">
                                <div className="flex justify-between gap-12">
                                    <div className="flex-1 flex items-end">
                                        <span className="text-[10px] font-bold whitespace-nowrap mr-2">Employee Name:</span>
                                        <span className="border-b border-black flex-1 text-[10px] font-semibold data-value pb-0.5">{data.employeeName}</span>
                                    </div>
                                    <div className="flex-1 flex items-end">
                                        <span className="text-[10px] font-bold whitespace-nowrap mr-2">Employee Signature:</span>
                                        <span className="border-b border-black flex-1 min-h-[16px]"></span>
                                    </div>
                                </div>
                                <div className="w-1/2 flex items-end">
                                    <span className="text-[10px] font-bold whitespace-nowrap mr-2">Signature Date:</span>
                                    <span className="border-b border-black flex-1 text-[10px] font-semibold data-value pb-0.5">{data.employeeSignatureDate ? new Date(data.employeeSignatureDate).toLocaleDateString('en-GB') : '_____________________'}</span>
                                </div>
                            </div>
                        </section>

                        <hr className="border-black mb-6" />

                        {/* HR Verification Section */}
                        <section className="mt-10 pt-4">
                            <h3 className="text-[11px] font-bold mb-1 uppercase tracking-tight">D. HR VERIFICATION SECTION</h3>
                            <div className="mb-4">
                                <span className="text-[10px] font-bold block mb-1">HR Remarks:</span>
                                <div className="text-[10px] italic data-value min-h-[20px]">
                                    {data.hrRemarks || '____________________________________________________________________________________________________'}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between gap-12 pt-2">
                                    <div className="flex-1 flex items-end">
                                        <span className="text-[10px] font-bold whitespace-nowrap mr-2">HR Name:</span>
                                        <span className="border-b border-black flex-1 text-[10px] font-semibold data-value pb-0.5">{data.hrName || ''}</span>
                                    </div>
                                    <div className="flex-1 flex items-end">
                                        <span className="text-[10px] font-bold whitespace-nowrap mr-2">HR Signature:</span>
                                        <span className="border-b border-black flex-1 min-h-[16px]"></span>
                                    </div>
                                </div>
                                <div className="w-1/2 flex items-end">
                                    <span className="text-[10px] font-bold whitespace-nowrap mr-2">Signature Date:</span>
                                    <span className="border-b border-black flex-1 text-[10px] font-semibold data-value pb-0.5">{data.hrSignatureDate ? new Date(data.hrSignatureDate).toLocaleDateString('en-GB') : '________________'}</span>
                                </div>
                            </div>
                        </section>
                    </div>

                </div>
            </div>

            <style>{`
                @media print {
                    @page { 
                        size: A4; 
                        margin: 0; 
                    }
                    .declarations-section {
                    break-before: page !important;
                    page-break-before: always !important;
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
                        font-family: 'Calibri', 'Inter', 'Segoe UI', Arial, sans-serif !important;
                        font-weight: 500 !important;
                        padding-bottom: 4px !important;
                        display: inline-flex !important;
                        align-items: flex-end !important;
                        line-height: 1 !important;
                        margin-bottom: 0 !important;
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