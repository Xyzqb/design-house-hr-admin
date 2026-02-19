import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';
import { nominationApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';

export default function NominationFormPrint() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchDetail(id);
    }, [id]);

    const fetchDetail = async (recId: string) => {
        try {
            const res = await nominationApi.getById(recId);
            setData(res);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load nomination form details');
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
                <p className="text-slate-500 font-medium">Loading nomination form...</p>
            </div>
        );
    }

    if (!data) return <div className="p-10 text-center font-bold text-red-500">Data not found</div>;

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header - Hidden on print */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins">NOMINATION FORM</h1>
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
                    PRINT NOMINATION FORM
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
                        <h1 className="text-[14px] font-bold text-[#0d3c68] tracking-wider uppercase">NOMINATION FORM</h1>
                        <span className="text-[10px] font-bold text-slate-600">(For HR Records & Statutory Compliance)</span>
                    </div>

                    {/* 1. EMPLOYEE DETAILS */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">1. Employee Details</h3>
                        <div className="space-y-3 px-1">
                            <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                                {/* Row 1 */}
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">1. Employee Name:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.employeeName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">EMP Code (HR):</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.empCode}</span>
                                </div>

                                {/* Row 2 */}
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">2. Designation:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.designation}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Department:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.department}</span>
                                </div>

                                {/* Row 3 */}
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">3. Father's / Spouse Name:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.fatherHusbandSpouse}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">4. Date of Birth:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">
                                        {data.dob ? new Date(data.dob).toLocaleDateString('en-GB') : ''}
                                    </span>
                                </div>

                                {/* Row 4 */}
                                <div className="flex items-center gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Gender:</span>
                                    <div className="flex gap-4">
                                        {['Male', 'Female', 'Other'].map(g => (
                                            <div key={g} className="flex items-center gap-1.5">
                                                <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.gender === g ? 'bg-black' : ''}`}>
                                                    {data.gender === g && <span className="text-[8px] text-white">✓</span>}
                                                </div>
                                                <span className="text-[11px] font-medium">{g}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">5. Date of Joining:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">
                                        {data.dateOfJoining ? new Date(data.dateOfJoining).toLocaleDateString('en-GB') : ''}
                                    </span>
                                </div>

                                {/* Row 5 */}
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">6. Mobile Number:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.mobileNumber}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Email ID:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.emailId}</span>
                                </div>

                               
                            </div>
                        </div>
                    </section>

                    {/* 2. NOMINEE DETAILS */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-2 uppercase tracking-wide">2. Nominee Details</h3>
                        <p className="text-[10px] italic text-slate-700 mb-4 px-1">
                            (In case of death/accident, benefits such as pending salary, gratuity, PF/ESI (if applicable) will be paid to the nominee.)
                        </p>

                        {/* Nominee 1 (Mandatory) */}
                        <div className="mb-5 px-1">
                            <h4 className="text-[11px] font-bold text-slate-900 mb-3">Nominee 1 (Mandatory)</h4>
                            <div className="space-y-3">
                                <div className="grid grid-cols-2 gap-x-12">
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-32">1. Full Name:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.nominee1FullName}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-48">Relationship with Employee:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.nominee1Relationship}</span>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-x-12">
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-32">2. Date of Birth:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">
                                            {data.nominee1Dob ? new Date(data.nominee1Dob).toLocaleDateString('en-GB') : ''}
                                        </span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-32">Mobile Number:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.nominee1Mobile}</span>
                                    </div>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-24">3. Address:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.nominee1Address}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">4. Percentage of Benefit:</span>
                                    <span className="border-b border-black w-24 px-2 data-value min-h-[1.2rem]">{data.nominee1Percentage || '100'}%</span>
                                </div>
                            </div>
                        </div>

                        {/* Nominee 2 (Optional) */}
                        <div className="mb-5 px-1">
                            <h4 className="text-[11px] font-bold text-slate-900 mb-3">Nominee 2 (Optional)</h4>
                            <div className="space-y-3">
                                <div className="grid grid-cols-2 gap-x-12">
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-32">1. Full Name:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.nominee2FullName}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-48">Relationship with Employee:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.nominee2Relationship}</span>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-x-12">
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-32">2. Date of Birth:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">
                                            {data.nominee2Dob ? new Date(data.nominee2Dob).toLocaleDateString('en-GB') : ''}
                                        </span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap w-32">Mobile Number:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.nominee2Mobile}</span>
                                    </div>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-24">3. Address:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.nominee2Address}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">4. Percentage of Benefit:</span>
                                    <span className="border-b border-black w-24 px-2 data-value min-h-[1.2rem]">{data.nominee2Percentage}%</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 3. GUARDIAN DETAILS */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-2 uppercase tracking-wide">3. Guardian Details (If Nominee is a Minor)</h3>
                        <p className="text-[10px] italic text-slate-700 mb-4 px-1">(Fill only if any nominee is below 18 years.)</p>
                        <div className="space-y-3 px-1">
                            <div className="grid grid-cols-2 gap-x-12">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">1. Guardian Name:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.guardianName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Mobile Number:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.guardianMobile}</span>
                                </div>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-56">2. Relationship with Minor Nominee:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.guardianRelationship}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-24">3. Address:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.guardianAddress}</span>
                            </div>
                        </div>
                    </section>

                    {/* 4. DOCUMENTS SUBMITTED */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">4. Documents Submitted</h3>
                        <div className="space-y-2 px-1">
                            {[
                                { key: 'docsAadhaarNominee', label: 'Aadhaar of Nominee(s)' },
                                { key: 'docsAadhaarGuardian', label: 'Aadhaar of Guardian (if applicable)' },
                                { key: 'docsAadhaarEmployee', label: "Employee's Aadhaar" },
                                { key: 'docsOther', label: 'Any Other:' }
                            ].map(doc => (
                                <div key={doc.key} className="flex items-center gap-2">
                                    <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data[doc.key] ? 'bg-black' : ''}`}>
                                        {data[doc.key] && <span className="text-[8px] text-white">✓</span>}
                                    </div>
                                    <span className="text-[11px] font-medium">{doc.label}</span>
                                    {doc.key === 'docsOther' && data.docsOther && (
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem] text-[10px]">{data.otherDocText}</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 5. EMPLOYEE DECLARATION */}
                    <section className="mb-6 pt-4">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">5. Employee Declaration</h3>
                        <div className="px-1">
                            <p className="text-[10px] leading-relaxed italic text-slate-800 mb-4">
                                I <span className="border-b border-black px-2 data-value font-semibold">{data.employeeName}</span> hereby declare that the above-mentioned nominee(s) are appointed by me to receive any
                                amount or benefit payable by Namo Gange Wellness Pvt. Ltd. in the event of my death or permanent disability.
                            </p>
                            <p className="text-[10px] leading-relaxed italic text-slate-800 mb-4">
                                I confirm that the information provided is true, correct, and complete. I will inform HR immediately in case of any change in nominee details.
                            </p>
                            <div className="grid grid-cols-2 gap-x-12 mt-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Employee Signature:</span>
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

                    {/* 6. HR SECTION (Verifier review) */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">6. HR Section (Verifier review)</h3>
                        <div className="space-y-3 px-1">
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-48">Document Verified By (Name):</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.verifiedBy}</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <span className="text-[11px] font-bold text-slate-900">Verifier Remarks (if any):</span>
                                <div className="border-b border-black w-full min-h-[3rem] px-2 data-value text-[10px] italic">{data.verifierRemarks}</div>
                            </div>
                            <div className="grid grid-cols-2 gap-x-12 mt-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-36">Verifier Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 min-h-[1.2rem]"></span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-16">Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">
                                        {data.verifierDate ? new Date(data.verifierDate).toLocaleDateString('en-GB') : ''}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 7. HR DEPARTMENT */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">7. HR Department</h3>
                        <div className="space-y-3 px-1">
                            <div className="flex flex-col gap-2">
                                <span className="text-[11px] font-bold text-slate-900">HR Remarks (if any):</span>
                                <div className="border-b border-black w-full min-h-[3rem] px-2 data-value text-[10px] italic">{data.hrRemarks}</div>
                            </div>
                            <div className="grid grid-cols-2 gap-x-12 mt-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">HR Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 min-h-[1.2rem]"></span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-16">Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">
                                        {data.hrDate ? new Date(data.hrDate).toLocaleDateString('en-GB') : ''}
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
        @page { size: A4; margin: 0; }
        
        * { 
            background: white !important;
            background-color: white !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
        }
        
        html, body { 
            background: white !important;
            margin: 0; 
            padding: 0; 
        }
        
        .no-print { display: none !important; }
        
        .data-value { 
            font-family: 'Calibri', 'Inter', 'Segoe UI', sans-serif; 
            font-weight: 600;
            background: transparent !important;
        }
        
        div, section, table, tbody, thead, td, th { 
            background: transparent !important;
        }
    }
            `}</style>
        </div>
    );
}
