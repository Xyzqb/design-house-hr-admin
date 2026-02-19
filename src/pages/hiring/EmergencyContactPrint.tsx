import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';
import { emergencyContactApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';

export function EmergencyContactPrint() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchDetail(id);
    }, [id]);

    const fetchDetail = async (recId: string) => {
        try {
            const res = await emergencyContactApi.getById(recId);
            setData(res);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load emergency contact details');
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
                <p className="text-slate-500 font-medium">Loading emergency contact details...</p>
            </div>
        );
    }

    if (!data) return <div className="p-10 text-center font-bold text-red-500">Data not found</div>;

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header - Hidden on print */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins">EMERGENCY CONTACT FORM</h1>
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
                    PRINT FORM
                </button>
            </div>

            {/* Printable Sheet */}
            <div className="max-w-[900px] mx-auto bg-white shadow-lg print:shadow-none p-4 print:p-0 min-h-[1050px]">
                <div className="print:p-[5mm]">
                    {/* Header Image */}
                    <div className="mb-4">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain" />
                    </div>

                    {/* Title */}
                    <div className="border-b-2 border-slate-900 pb-1 mb-6 flex justify-between items-end">
                        <h1 className="text-[14px] font-bold text-[#0d3c68] tracking-wider uppercase">EMERGENCY CONTACT DETAILS FORM</h1>
                        <span className="text-[10px] font-bold text-slate-600">(To be filled by the employee at the time of joining)</span>
                    </div>

                    {/* 1. EMPLOYEE DETAILS */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">1. Employee Details</h3>
                        <div className="space-y-3 px-1">
                            <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">1. Employee Name:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.employeeName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Employee Code (HR):</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.empCode}</span>
                                </div>

                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">2. Designation:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.designation}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Department:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.department}</span>
                                </div>

                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">3. Date of Joining:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">
                                        {data.dateOfJoining ? new Date(data.dateOfJoining).toLocaleDateString('en-GB') : ''}
                                    </span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Work Location:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.workLocation}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 2. PRIMARY EMERGENCY CONTACT */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-1 uppercase tracking-wide">2. Primary Emergency Contact <span className="text-[10px] text-slate-500 normal-case font-medium italic from-neutral-400">(This person will be contacted first in case of emergency)</span></h3>
                        <div className="space-y-3 px-1 mt-3">
                            <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">1. Full Name:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.primaryName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Relationship to Employee:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.primaryRelation}</span>
                                </div>

                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">2. Mobile No.:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.primaryMobile}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Alternate Number:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.primaryAlternateNo}</span>
                                </div>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-32">3. Full Address:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.primaryAddress}</span>
                            </div>
                        </div>
                    </section>

                    {/* 3. SECONDARY EMERGENCY CONTACT */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-1 uppercase tracking-wide">3. Secondary Emergency Contact <span className="text-[10px] text-slate-500 normal-case font-medium italic from-neutral-400">(Optional but Recommended)</span></h3>
                        <div className="space-y-3 px-1 mt-3">
                            <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">1. Full Name:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.secondaryName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Relationship to Employee:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.secondaryRelation}</span>
                                </div>

                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">2. Mobile No.:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.secondaryMobile}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Alternate Number:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.secondaryAlternateNo}</span>
                                </div>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-32">3. Full Address:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.secondaryAddress}</span>
                            </div>
                        </div>
                    </section>

                    {/* 4. MEDICAL INFORMATION */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-1 uppercase tracking-wide">4. Medical Information <span className="text-[10px] text-slate-500 normal-case font-medium italic from-neutral-400">(Optional) (Shared only to help the company respond properly in an emergency.)</span></h3>
                        <div className="space-y-3 px-1 mt-3">
                            <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">1. Blood Group:</span>
                                    <span className="border-b border-black w-32 px-2 data-value min-h-[1.2rem]">{data.bloodGroup}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Known Medical Conditions:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.knownMedicalConditions}</span>
                                </div>

                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">2. Allergies (if any):</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.allergies}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Regular Medication (if any):</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.regularMedication}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 5. DOCUMENTS SUBMITTED */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">5. Documents Submitted</h3>
                        <div className="space-y-2 px-1">
                            <div className="flex gap-8">
                                <div className="flex items-center gap-2">
                                    <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.docs?.aadhaarNominee ? 'bg-black' : ''}`}>
                                        {data.docs?.aadhaarNominee && <span className="text-[8px] text-white">✓</span>}
                                    </div>
                                    <span className="text-[11px] font-medium">Aadhaar of Nominee(s)</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.docs?.aadhaarGuardian ? 'bg-black' : ''}`}>
                                        {data.docs?.aadhaarGuardian && <span className="text-[8px] text-white">✓</span>}
                                    </div>
                                    <span className="text-[11px] font-medium">Aadhaar of Guardian</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.docs?.aadhaarEmployee ? 'bg-black' : ''}`}>
                                        {data.docs?.aadhaarEmployee && <span className="text-[8px] text-white">✓</span>}
                                    </div>
                                    <span className="text-[11px] font-medium">Employee's Aadhaar</span>
                                </div>
                                {data.otherDocText && (
                                    <div className="flex items-center gap-2">
                                        <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.docs?.other ? 'bg-black' : ''}`}>
                                            {data.docs?.other && <span className="text-[8px] text-white">✓</span>}
                                        </div>
                                        <span className="text-[11px] font-medium">Any Other: <span className="border-b border-black px-1">{data.otherDocText}</span></span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* 6. EMPLOYEE DECLARATION */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">6. Employee Declaration</h3>
                        <div className="px-1">
                            <ul className="list-disc pl-5 text-[10px] text-slate-800 italic space-y-1 mb-4">
                                <li>I hereby declare that the above details are true and correct to the best of my knowledge.</li>
                                <li>I will immediately inform HR if any emergency contact details change.</li>
                            </ul>

                            <div className="grid grid-cols-2 gap-x-12 mt-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Employee Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 min-h-[1.2rem]"></span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-16">Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">
                                        {data.employeeSignatureDate ? new Date(data.employeeSignatureDate).toLocaleDateString('en-GB') : ''}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 7. HR VERIFICATION SECTION */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">7. HR Verification Section</h3>
                        <div className="space-y-3 px-1">
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-32">Verified By:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.verifiedBy}</span>
                            </div>

                            <div className="flex flex-col gap-2">
                                <span className="text-[11px] font-bold text-slate-900">Remarks (If Any):</span>
                                <div className="border-b border-black w-full min-h-[2rem] px-2 data-value text-[10px] italic">{data.hrRemarks}</div>
                            </div>

                            <div className="grid grid-cols-2 gap-x-12 mt-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">HR Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 min-h-[1.2rem]"></span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Verification Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">
                                        {data.verificationDate ? new Date(data.verificationDate).toLocaleDateString('en-GB') : ''}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* Print Styles */}
            <style>{`
    @media print {
        @page { size: A4; margin: 5mm !important; }
        section {
    margin-bottom: 8px !important;
}

h3 {
    margin-bottom: 6px !important;
}

.space-y-4 > * + * {
    margin-top: 8px !important;
}

.gap-y-6 {
    row-gap: 8px !important;
}

.mb-6 {
    margin-bottom: 8px !important;
}

.mt-4 {
    margin-top: 6px !important;
}
        
        * { 
            background: white !important;
            background-color: white !important;
            box-sizing: border-box !important; 
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
        }
        
        html, body { 
            margin: 0; 
            padding: 0; 
            background: white !important;
            background-color: white !important;
        }
        
        .no-print { display: none !important; }
        
        div, section, span { 
            background: transparent !important;
        }
        
        .page-container {
            background: white !important;
        }
        
        /* Matching Interview Evaluation Styles */
        .font-bold { font-weight: 600 !important; }
        .data-value { 
            font-family: 'Calibri', 'Inter', 'Segoe UI', Arial, sans-serif !important; 
            font-weight: 500 !important;
            display: inline-flex !important;
            align-items: flex-end !important;
            line-height: 1 !important;
            padding-bottom: 2px !important;
            background: transparent !important;
        }
    }
`}</style>
        </div>
    );
}
