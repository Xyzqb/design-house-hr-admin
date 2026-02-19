import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { itPolicyApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';

export default function ITPolicyPrint() {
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
            const record = await itPolicyApi.getById(id!);
            setData(record);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to fetch IT Policy details');
            navigate('/hiring/step-15');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-[#0d3c68]" />
                <p className="text-slate-500 font-medium tracking-tight">Loading IT Policy Preview...</p>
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
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins">IT POLICY PREVIEW</h1>
            </div>

            {/* Controls - Hidden on print */}
            <div className="flex items-center justify-between no-print mb-4">
                <button
                    onClick={() => navigate('/hiring/step-15')}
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
                    PRINT POLICY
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
                                IT POLICY & IT ACCEPTANCE FORM
                            </h1>
                            <span className="text-[8.5pt] italic font-bold whitespace-nowrap">(To be signed by all employees at the time of joining)</span>
                        </div>

                        <div className="mt-4 space-y-4 leading-[1.4] text-justify text-[10.5pt]">
                            <section>
                                <h2 className="font-bold text-[11.5pt] mb-1 uppercase text-[#2e2e2e]">1. Purpose of This Policy</h2>
                                <p>
                                    This IT Policy outlines the rules, responsibilities, and security standards that every Employee must follow while using Company systems, devices, software, and data. By signing this form, the Employee confirms full compliance.
                                </p>
                            </section>

                            <div className="w-full border-t border-slate-300"></div>

                            <section className="space-y-3">
                                <h2 className="font-bold text-[11.5pt] mb-0.5 uppercase text-[#2e2e2e]">2. IT SYSTEM USAGE POLICY</h2>

                                <div>
                                    <h3 className="font-bold text-[11pt] mb-0.5">2.1 Acceptable Use</h3>
                                    <ul className="list-disc ml-8 space-y-0.5">
                                        <li>All Company devices, software, email accounts, CRM systems, and communication tools must be used strictly for official work.</li>
                                        <li>Personal use should be minimal and must not interfere with work or security.</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="font-bold text-[11pt] mb-0.5">2.2 Prohibited Activities</h3>
                                    <p className="mb-1">Employees are strictly prohibited from:</p>
                                    <ul className="list-disc ml-8 space-y-0.5">
                                        <li>Installing unauthorised software, extensions, or applications.</li>
                                        <li>Accessing unsafe websites or downloading illegal/pirated content.</li>
                                        <li>Sharing Company data through personal email, WhatsApp, or cloud storage.</li>
                                        <li>Using USB drives or external devices without IT approval.</li>
                                        <li>Altering system settings or disabling security configurations.</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="font-bold text-[11pt] mb-0.5">2.3 Data Security & Confidentiality</h3>
                                    <p>
                                        The Employee must protect all Company data, refrain from storing or sending it to personal devices or accounts, maintain strong and private passwords, and immediately report any suspicious activity, virus warning, or potential security breach.
                                    </p>
                                    <p className="font-bold mt-1.5 underline">Any violation may be treated as misconduct and attract disciplinary action.</p>
                                </div>

                                <div className="w-full border-t border-slate-300"></div>

                                <div>
                                    <h3 className="font-bold text-[11pt] mb-0.5 uppercase tracking-tight text-[#2e2e2e]">2.4 Device Handling & Care (FINAL APPROVED VERSION)</h3>
                                    <div className="space-y-2">
                                        <p><span className="font-bold">A. Responsibility for Company Device:</span> The Employee is responsible for the safe handling and proper use of all Company-issued devices, including laptops, chargers, mobiles, and IT accessories. Any loss, damage, or misuse due to negligence will be chargeable as per Company policy.</p>
                                        <p><span className="font-bold">B. Use of Personal Laptop / Device for Work:</span> If the Employee uses a personal laptop/device for Company work:</p>
                                        <ul className="list-disc ml-8 space-y-0.5">
                                            <li>No software or application may be installed for Company purposes without IT Department approval.</li>
                                            <li>The device must undergo mandatory IT security screening and clearance, including antivirus check, firewall verification, and compatibility review.</li>
                                            <li>Only after <span className="font-bold italic">IT approval</span> may the device be used for any Company-related task.</li>
                                        </ul>
                                        <p><span className="font-bold">C. Modifications or Repairs:</span></p>
                                        <ul className="list-disc ml-8 space-y-0.5">
                                            <li>Only the <span className="font-bold">Company’s IT Team</span> is authorised to install, modify, repair, or upgrade any Company device.</li>
                                            <li>The Employee shall not attempt self-repair, use third-party technicians, or modify system settings.</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="w-full border-t border-slate-300"></div>

                                <div className="space-y-3">
                                    <h3 className="font-bold text-[11pt] mb-0.5 uppercase tracking-tight text-[#2e2e2e]">2.5 Email & Communication Policy</h3>
                                    <ul className="list-disc ml-8 space-y-0.5">
                                        <li>Official communication must be through Company email or approved platforms.</li>
                                        <li>Employees must not send internal documents to personal emails.</li>
                                        <li>Unauthorised mass emailing or forwarding confidential information is prohibited.</li>
                                    </ul>
                                </div>

                                <div className="w-full border-t border-slate-300"></div>

                                <div className="space-y-3">
                                    <h3 className="font-bold text-[11pt] mb-0.5 uppercase tracking-tight text-[#2e2e2e]">2.6 Internet Usage</h3>
                                    <p>Internet resources are provided for business use. Employees must avoid:</p>
                                    <ul className="list-disc ml-8 space-y-0.5">
                                        <li>Video streaming unrelated to work.</li>
                                        <li>Downloading large files without permission.</li>
                                        <li>Accessing inappropriate or harmful website.</li>
                                    </ul>
                                </div>

                                <div className="w-full border-t border-slate-300"></div>

                                <div className="space-y-3">
                                    <h3 className="font-bold text-[11pt] mb-0.5 uppercase tracking-tight text-[#2e2e2e]">2.7 Exit & Offboarding IT Rules</h3>
                                    <p>Upon resignation or termination, the Employee must:</p>
                                    <div className="grid grid-cols-2 gap-4 ml-4">
                                        <ul className="list-disc ml-4 space-y-0.5">
                                            <li>Return all Company devices and accessories.</li>
                                            <li>Hand over all passwords, access credentials, and files.</li>
                                        </ul>
                                        <ul className="list-disc ml-4 space-y-0.5">
                                            <li>Delete Company data from personal devices immediately.</li>
                                            <li>Cooperate fully in the IT <span className="italic underline">offboarding</span> process.</li>
                                        </ul>
                                    </div>
                                    <p className="font-bold underline">Failure to comply may delay final settlement or attract legal action.</p>
                                </div>
                            </section>
                        </div>

                        <div className="w-full border-b-2 border-black pt-1"></div>

                        <section className="pt-2">
                            <h2 className="font-bold text-[11.5pt] uppercase mb-2 text-[#2e2e2e]">3. EMPLOYEE IT DECLARATION & ACCEPTANCE (Smart & Concise)</h2>
                            <p className="border border-slate-200 p-3 italic bg-slate-50 leading-loose">
                                I, <span className="font-bold uppercase underline px-1 inline-block min-w-[120px] text-center">
                                    {data.candidateName}
                                </span> (Employee Name), hereby confirm that I have read and understood the IT Policy of Design House India Pvt. Ltd. I agree to follow all IT rules and security requirements, acknowledge that any violation may lead to disciplinary action, and consent to IT monitoring for security purposes. I also agree to IT inspection for any personal device used for Company work and accept full responsibility for the care and proper handling of Company equipment.
                            </p>

                            <div className="mt-4">
                                <h3 className="font-bold text-[11pt] mb-3 uppercase tracking-tight text-[#2e2e2e]">3.1. Employee Details</h3>
                                <div className="grid grid-cols-2 gap-y-3 gap-x-12 ml-4">
                                    <div className="flex gap-2">
                                        <span className="w-36 font-bold whitespace-nowrap text-[10.5pt]">1. Employee Name:</span>
                                        <div className="flex-1 border-b border-black text-[10.5pt] font-medium px-2">{data.candidateName}</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="w-40 font-bold whitespace-nowrap text-[10.5pt]">Employee Code (HR):</span>
                                        <div className="flex-1 border-b border-black text-[10.5pt] font-medium px-2">{data.employeeCode}</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="w-36 font-bold whitespace-nowrap text-[10.5pt]">2. Designation:</span>
                                        <div className="flex-1 border-b border-black text-[10.5pt] font-medium px-2">{data.designation}</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="w-40 font-bold whitespace-nowrap text-[10.5pt]">Department:</span>
                                        <div className="flex-1 border-b border-black text-[10.5pt] font-medium px-2">{data.department}</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className="w-36 font-bold whitespace-nowrap text-[10.5pt]">3. Date of Joining:</span>
                                        <div className="flex-1 border-b border-black text-[10.5pt] font-medium px-2">{data.dateOfJoining ? new Date(data.dateOfJoining).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''}</div>
                                    </div>
                                    <div className="flex gap-2 items-baseline text-[10.5pt]">
                                        <span className="w-40 font-bold whitespace-nowrap">Work Location:</span>
                                        <div className="flex-1 border-b border-black font-medium px-2 whitespace-nowrap overflow-visible">
                                            {data.workLocation}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12">
                                <h3 className="font-bold text-[11pt] mb-8 underline uppercase tracking-tight">Signatures Section:</h3>
                                <div className="grid gap-y-12 ml-4">
                                    <div className="grid grid-cols-[1fr_200px] gap-x-12">
                                        <div className="flex items-end gap-2">
                                            <span className="font-bold text-[10.5pt] whitespace-nowrap">• Employee Signature:</span>
                                            <div className="flex-1 border-b border-black h-6 font-medium text-center">{data.employeeSignature}</div>
                                        </div>
                                        <div className="flex items-end gap-2">
                                            <span className="font-bold text-[10.5pt] w-12 text-right">Date:</span>
                                            <div className="flex-1 border-b border-black h-6 font-medium text-center tracking-tighter">
                                                {data.employeeSignatureDate ? new Date(data.employeeSignatureDate).toLocaleDateString('en-GB') : ''}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-[1fr_200px] gap-x-12">
                                        <div className="flex items-end gap-2">
                                            <span className="font-bold text-[10.5pt] whitespace-nowrap">• IT Department Signature:</span>
                                            <div className="flex-1 border-b border-black h-6 font-medium text-center">{data.itDepartmentSignature}</div>
                                        </div>
                                        <div className="flex items-end gap-2">
                                            <span className="font-bold text-[10.5pt] w-12 text-right">Date:</span>
                                            <div className="flex-1 border-b border-black h-6 font-medium text-center tracking-tighter">
                                                {data.itDepartmentSignatureDate ? new Date(data.itDepartmentSignatureDate).toLocaleDateString('en-GB') : ''}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-[1fr_200px] gap-x-12">
                                        <div className="flex items-end gap-2">
                                            <span className="font-bold text-[10.5pt] whitespace-nowrap">• HR Department Signature:</span>
                                            <div className="flex-1 border-b border-black h-6 font-medium text-center">{data.hrDepartmentSignature}</div>
                                        </div>
                                        <div className="flex items-end gap-2">
                                            <span className="font-bold text-[10.5pt] w-12 text-right">Date:</span>
                                            <div className="flex-1 border-b border-black h-6 font-medium text-center tracking-tighter">
                                                {data.hrDepartmentSignatureDate ? new Date(data.hrDepartmentSignatureDate).toLocaleDateString('en-GB') : ''}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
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
    
    .bg-slate-50 {
        background-color: white !important;
    }
    
    .data-value { 
        font-family: 'Calibri', 'Inter', 'Segoe UI', sans-serif; 
        font-weight: 600;
        background: transparent !important;
    }
}
`}</style>
            </div>
        </div>
    );
}
