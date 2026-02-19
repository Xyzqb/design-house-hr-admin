import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { codeOfConductApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';

export default function CodeOfConductPrint() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchRecord();
    }, [id]);

    const fetchRecord = async () => {
        try {
            setLoading(true);
            const record = await codeOfConductApi.getById(id!);
            setData(record);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to fetch Code of Conduct details');
            navigate('/hiring/step-16');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-[#0d3c68]" />
                <p className="text-slate-500 font-medium tracking-tight">Loading Code of Conduct Preview...</p>
            </div>
        );
    }

    if (!data) return <div className="p-10 text-center text-red-500 font-bold">Data not found</div>;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header - Hidden on print */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins px-4">CODE OF CONDUCT PREVIEW</h1>
            </div>

            {/* Controls - Hidden on print */}
            <div className="flex items-center justify-between no-print mb-4 px-4">
                <button
                    onClick={() => navigate('/hiring/step-16')}
                    className="flex items-center gap-2 text-slate-600 hover:text-[#0d3c68] font-bold text-[10px] transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    BACK TO LIST
                </button>
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 bg-[#0d3c68] text-white px-5 py-1.5 rounded-[2px] shadow-sm hover:bg-[#0a2e50] font-bold text-[10px] transition-all"
                >
                    <Printer className="h-4 w-4" />
                    PRINT FORM
                </button>
            </div>

            {/* Printable Sheet */}
            <div className="max-w-[900px] mx-auto bg-white shadow-lg print:shadow-none p-4 print:p-0 min-h-[1050px] font-serif text-[11pt] text-black">
                <div className="print:p-[5mm]">
                    {/* Header Image */}
                    <div className="mb-4">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain" />
                    </div>

                    <div className="px-2">
                        {/* Document Title */}
                        <div className="flex items-center justify-between mb-0 mt-2 border-b-2 border-black pb-1">
                            <h1 className="text-[14pt] font-semibold text-[#ed7d31] uppercase tracking-[0.05em] whitespace-nowrap">
                                CODE OF CONDUCT – EMPLOYEE ACCEPTANCE FORM
                            </h1>
                        </div>

                        <div className="mt-4 space-y-4 leading-[1.4] text-justify text-[10.5pt]">
                            <section>
                                <h2 className="font-bold text-[11.5pt] mb-1 uppercase text-[#2e2e2e]">Employee Acknowledgment & Acceptance</h2>
                                <p className="leading-loose">
                                    I, <span className="font-bold uppercase underline px-1 inline-block min-w-[150px] text-center data-value">
                                        {data.candidateName}
                                    </span> (Employee Name), hereby acknowledge that I have read, understood, and agree to comply with the Code of Conduct of Design House India Pvt. Ltd. I understand that the Company expects all employees to maintain the highest standards of professionalism, ethics, and integrity always. By signing this document, I confirm my acceptance of the following:
                                </p>
                            </section>

                            <div className="w-full border-t border-slate-300"></div>

                            <section className="space-y-4">
                                <div>
                                    <h3 className="font-bold text-[11pt] mb-1">1. Professional Behaviour & Workplace Ethics</h3>
                                    <p className="mb-1 font-medium italic">I agree to:</p>
                                    <ul className="list-disc ml-8 space-y-0.5">
                                        <li>Maintain respectful, courteous, and professional behaviour with colleagues, clients, vendors, and management.</li>
                                        <li>Uphold integrity, honesty, and fairness in all tasks and communication.</li>
                                        <li>Avoid any behaviour that may cause conflict, harassment, discrimination, or a hostile work environment.</li>
                                        <li>Follow all Company rules, policies, standard operating procedures (SOPs), and instructions issued by management.</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="font-bold text-[11pt] mb-1">2. Confidentiality & Data Protection</h3>
                                    <p className="mb-1 font-medium italic">I understand and agree that:</p>
                                    <ul className="list-disc ml-8 space-y-0.5">
                                        <li>All Company information, client details, pricing, operational plans, strategies, documents, or digital data must be kept strictly confidential.</li>
                                        <li>I will not disclose, copy, store, or transfer Company information to any external person or personal device without written approval.</li>
                                        <li>I will comply with all IT, data privacy, and cyber security guidelines of the Company.</li>
                                    </ul>
                                    <p className="font-bold mt-2 underline">Any breach of confidentiality may result in disciplinary action, including legal proceedings under applicable laws.</p>
                                </div>

                                <div className="grid grid-cols-2 gap-x-12">
                                    <div>
                                        <h3 className="font-bold text-[11pt] mb-1">3. Conflict of Interest</h3>
                                        <ul className="list-disc ml-8 space-y-0.5">
                                            <li>I shall not engage in any external employment, freelance work, consultancy, or business activity without prior written approval.</li>
                                            <li>I will not use my position, Company resources, or Company information for personal gain or for the benefit of any third party.</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[11pt] mb-1">4. Integrity & Anti-Fraud Commitment</h3>
                                        <ul className="list-disc ml-8 space-y-0.5">
                                            <li>I will not participate in or support bribery, corruption, financial misconduct, false claims, or manipulation of records.</li>
                                            <li>I will immediately report any unethical, fraudulent, or suspicious activity to management.</li>
                                        </ul>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-bold text-[11pt] mb-1">5. Use of Company Property</h3>
                                    <p className="mb-1 font-medium italic">I understand that:</p>
                                    <ul className="list-disc ml-8 space-y-0.5">
                                        <li>All Company assets (laptop, devices, files, documents, ID cards, tools, etc.) must be used responsibly and only for official purposes.</li>
                                        <li>Any damage or loss due to negligence may be recoverable as per Company policy.</li>
                                        <li>All Company property must be returned immediately upon resignation or termination.</li>
                                    </ul>
                                </div>

                                <div className="grid grid-cols-2 gap-x-12">
                                    <div>
                                        <h3 className="font-bold text-[11pt] mb-1">6. Attendance, Punctuality & Discipline</h3>
                                        <ul className="list-disc ml-8 space-y-0.5">
                                            <li>Report to work on time and adhere to the assigned working hours.</li>
                                            <li>Follow leave guidelines and obtain approval before taking leave except in emergencies.</li>
                                            <li>Maintain discipline and adhere to all conduct expectations set by the Company.</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[11pt] mb-1">7. Social Media & Public Conduct</h3>
                                        <ul className="list-disc ml-8 space-y-0.5">
                                            <li>I will not post or share any negative, defamatory, confidential, or sensitive information about the Company on social media or public platforms.</li>
                                            <li>I will ensure that my online behaviour reflects professionalism and does not harm the Company’s reputation.</li>
                                        </ul>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-bold text-[11pt] mb-1">8. Compliance with Law & Company Policies</h3>
                                    <ul className="list-disc ml-8 space-y-0.5">
                                        <li>I must follow all applicable laws, including labour, IT, privacy, and safety regulations.</li>
                                        <li>I must comply with all policies provided by HR, including future amendments.</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="font-bold text-[11pt] mb-1 uppercase tracking-tight text-[#2e2e2e]">9. Consequences of Violation</h3>
                                    <ul className="list-disc ml-8 space-y-0.5">
                                        <li>Any violation of the Code of Conduct may result in disciplinary action, including written warning, suspension, salary deduction, termination of employment, or legal action, depending on the severity of the breach.</li>
                                        <li>Repeated violations will be treated as misconduct and may lead to immediate termination.</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="font-bold text-[11pt] mb-1 uppercase tracking-tight text-[#2e2e2e]">10. Confirmation</h3>
                                    <p className="mb-1 font-medium italic">By signing below, I confirm that:</p>
                                    <ul className="list-disc ml-8 space-y-0.5">
                                        <li>I have received and read the Company's Code of Conduct.</li>
                                        <li>I fully understand the expectations and obligations described herein.</li>
                                        <li>I voluntarily agree to comply with all rules, policies, and behavioural standards.</li>
                                        <li>I understand the consequences of non-compliance.</li>
                                    </ul>
                                </div>
                            </section>

                            <div className="w-full border-b-2 border-black pt-1"></div>

                            <section className="pt-2">
                                <h3 className="font-bold text-[11pt] mb-3 uppercase tracking-tight text-[#2e2e2e]">Employee Details & Signature</h3>
                                <div className="grid grid-cols-2 gap-y-3 gap-x-12 ml-4">
                                    <div className="flex gap-2">
                                        <span className="w-36 font-bold whitespace-nowrap text-[10.5pt]">1. Name:</span>
                                        <div className="flex-1 border-b border-black text-[10.5pt] px-2 data-value">{data.candidateName}</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="w-40 font-bold whitespace-nowrap text-[10.5pt]">Employee Code (HR):</span>
                                        <div className="flex-1 border-b border-black text-[10.5pt] px-2 data-value">{data.employeeCode}</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="w-36 font-bold whitespace-nowrap text-[10.5pt]">2. Designation:</span>
                                        <div className="flex-1 border-b border-black text-[10.5pt] px-2 data-value">{data.designation}</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="w-40 font-bold whitespace-nowrap text-[10.5pt]">Department:</span>
                                        <div className="flex-1 border-b border-black text-[10.5pt] px-2 data-value">{data.department}</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="w-36 font-bold whitespace-nowrap text-[10.5pt]">3. Date of Joining:</span>
                                        <div className="flex-1 border-b border-black text-[10.5pt] px-2 data-value">{data.dateOfJoining ? new Date(data.dateOfJoining).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''}</div>
                                    </div>
                                    <div className="flex gap-2 items-baseline text-[10.5pt]">
                                        <span className="w-40 font-bold whitespace-nowrap">Work Location:</span>
                                        <div className="flex-1 border-b border-black px-2 data-value whitespace-nowrap overflow-visible">
                                            {data.workLocation}
                                        </div>
                                    </div>
                                    <div className="flex gap-2 mt-4">
                                        <span className="w-36 font-bold whitespace-nowrap text-[10.5pt]">4. Signature:</span>
                                        <div className="flex-1 border-b border-black text-[10.5pt] px-2 text-center data-value">{data.employeeSignature}</div>
                                    </div>
                                    <div className="flex gap-2 mt-4">
                                        <span className="w-40 font-bold whitespace-nowrap text-[10.5pt]">Signature Date:</span>
                                        <div className="flex-1 border-b border-black text-[10.5pt] px-2 text-center data-value">{data.employeeSignatureDate ? new Date(data.employeeSignatureDate).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''}</div>
                                    </div>
                                </div>
                            </section>

                            <div className="w-full border-b-2 border-slate-200 mt-6"></div>

                            <section className="pt-4">
                                <h3 className="font-bold text-[11pt] mb-4 uppercase tracking-tight text-[#2e2e2e]">For HR / Employer Use Only</h3>
                                <div className="ml-4 space-y-6">
                                    <div className="flex gap-2 max-w-md">
                                        <span className="w-40 font-bold whitespace-nowrap text-[10.5pt]">Verified By (HR):</span>
                                        <div className="flex-1 border-b border-black text-[10.5pt] px-2 data-value">{data.verifiedByHr || '\u00A0'}</div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-x-12">
                                        <div className="flex gap-2">
                                            <span className="font-bold whitespace-nowrap text-[10.5pt]">HR Department Signature:</span>
                                            <div className="flex-1 border-b border-black text-[10.5pt] px-2 text-center data-value">{data.hrDepartmentSignature || '\u00A0'}</div>
                                        </div>
                                        <div className="flex gap-2">
                                            <span className="w-32 font-bold whitespace-nowrap text-[10.5pt]">Signature Date:</span>
                                            <div className="flex-1 border-b border-black text-[10.5pt] px-2 text-center data-value">{data.hrDepartmentSignatureDate ? new Date(data.hrDepartmentSignatureDate).toLocaleDateString('en-GB') : '\u00A0'}</div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>

                <style>{`
@media print {
    @page { margin: 0; size: A4; }
    
    * { 
        background: white !important;
        background-color: white !important;
        box-sizing: border-box !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
    }
    
    html, body { 
        background: white !important;
        background-color: white !important;
        margin: 0; 
        padding: 0; 
    }
    
    .page-container { 
        background: white !important; 
        padding: 0 !important; 
    }
    
    .no-print { display: none !important; }
    
    div, section, p, ul, li { 
        background: transparent !important;
    }
    
    /* Matching Interview Evaluation Styling for data values */
    .data-value {
        font-family: 'Calibri', 'Inter', 'Segoe UI', Arial, sans-serif !important;
        font-weight: 500 !important;
        text-transform: uppercase !important;
        padding-bottom: 2px !important;
        display: inline-flex !important;
        align-items: flex-end !important;
        line-height: 1 !important;
        color: #000 !important;
        background: transparent !important;
    }
}
`}</style>
            </div>
        </div>
    );
}
