import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { itAssetsApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';

export default function ITAssetsPrint() {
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
            const record = await itAssetsApi.getById(id!);
            setData(record);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to fetch IT Assets details');
            navigate('/hiring/step-18');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-[#0d3c68]" />
                <p className="text-slate-500 font-medium tracking-tight">Loading IT Assets Preview...</p>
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
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins px-4">IT ASSETS PREVIEW</h1>
            </div>

            {/* Controls - Hidden on print */}
            <div className="flex items-center justify-between no-print mb-4 px-4">
                <button
                    onClick={() => navigate('/hiring/step-18')}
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

            {/* PRINT VIEW */}
            <div className="max-w-[900px] mx-auto bg-white shadow-lg print:shadow-none font-serif text-[10pt] text-black min-h-[297mm]">
                <div className="print:p-[5mm]">
                    {/* Header Image */}
                    <div className="mb-4">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain" />
                    </div>

                    <div className="px-[12mm] py-2">
                        {/* Main Title - Orange like Word Doc */}
                        <div className="mb-6 border-b-2 border-[#ed7d31] pb-1">
                            <h1 className="text-[15px] font-bold text-[#ed7d31] uppercase tracking-[0.05em] text-left">
                                IT ASSETS / IT ACCESS / STATIONERY FORM
                            </h1>
                        </div>

                        <div className="space-y-6">
                            {/* 1. Employee Info */}
                            <section>
                                <h2 className="text-[12px] font-bold text-slate-900 mb-3 uppercase tracking-wide">1. Employee Information</h2>
                                <div className="space-y-3 px-1">
                                    <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                                        <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                            <span className="whitespace-nowrap w-40">Employee Name:</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem] uppercase">{data.candidateName}</span>
                                        </div>
                                        <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                            <span className="whitespace-nowrap w-40">Unique ID (if issued):</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.uniqueId}</span>
                                        </div>
                                        <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                            <span className="whitespace-nowrap w-40">Personal Email:</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem] italic">{data.personalEmail}</span>
                                        </div>
                                        <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                            <span className="whitespace-nowrap w-32">Official Email ID:</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.officialEmail}</span>
                                        </div>
                                        <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                            <span className="whitespace-nowrap w-40">Mobile Number:</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.mobileNumber}</span>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* 2. IT Access */}
                            <section>
                                <h2 className="text-[12px] font-bold text-slate-900 mb-3 uppercase tracking-wide">2. IT Access Required (Tick all that apply)</h2>
                                <div className="ml-2 space-y-4 px-1">
                                    <div>
                                        <h3 className="text-[11px] font-bold text-slate-900 mb-2 italic">A. Email & Communication Access</h3>
                                        <div className="grid grid-cols-2 gap-y-2">
                                            {['Official Email ID', 'Calendar Access', 'Mailing Groups / Distribution Lists', 'Video Conferencing Tools (Meet/Zoom)'].map(opt => (
                                                <div key={opt} className="flex items-center gap-2">
                                                    <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center font-bold ${(data.access_email || []).includes(opt) ? 'bg-slate-100 italic' : ''}`}>
                                                        {(data.access_email || []).includes(opt) && <span className="text-[10px]">✓</span>}
                                                    </div>
                                                    <span className="text-[10.5px] font-medium text-slate-800">{opt}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-[11px] font-bold text-slate-900 mb-2 italic">B. System / Application Access</h3>
                                        <div className="grid grid-cols-3 gap-y-2">
                                            {['CRM System', 'Finance / Billing Software', 'HRMS / Attendance App', 'Project Management Tools', 'Sales Tools / Lead System', 'Internal Portals / Dashboards', 'Cloud Storage'].map(opt => (
                                                <div key={opt} className="flex items-center gap-2">
                                                    <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center font-bold ${(data.access_system || []).includes(opt) ? 'bg-slate-100 italic' : ''}`}>
                                                        {(data.access_system || []).includes(opt) && <span className="text-[10px]">✓</span>}
                                                    </div>
                                                    <span className="text-[10.5px] font-medium text-slate-800">{opt}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="flex items-end gap-2 text-[10.5px] font-bold text-slate-900 mt-2">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center font-bold ${data.system_other ? 'bg-slate-100 italic' : ''}`}>
                                                {data.system_other && <span className="text-[10px]">✓</span>}
                                            </div>
                                            <span className="whitespace-nowrap">Any Other:</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.system_other}</span>
                                        </div>
                                    </div>
                                    <div>
                                        <h2 className="text-[11px] font-bold text-slate-900 mb-2 italic">C. Device & Network Access</h2>
                                        <div className="grid grid-cols-3 gap-y-2">
                                            {['Laptop / Desktop Assigned', 'Biometric Access', 'Mobile Phone', 'Wi-Fi / Internet Access', 'Charger / Accessories', 'VPN Access'].map(opt => (
                                                <div key={opt} className="flex items-center gap-2">
                                                    <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center font-bold ${(data.access_device || []).includes(opt) ? 'bg-slate-100 italic' : ''}`}>
                                                        {(data.access_device || []).includes(opt) && <span className="text-[10px]">✓</span>}
                                                    </div>
                                                    <span className="text-[10.5px] font-medium text-slate-800">{opt}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="flex items-end gap-2 text-[10.5px] font-bold text-slate-900 mt-2">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center font-bold ${data.sharedFolder_other ? 'bg-slate-100 italic' : ''}`}>
                                                {data.sharedFolder_other && <span className="text-[10px]">✓</span>}
                                            </div>
                                            <span className="whitespace-nowrap">Shared Folder Access (Specify):</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.sharedFolder_other}</span>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <div className="grid grid-cols-2 gap-x-6 print:grid-cols-1 print:gap-y-4">
                                {/* 3. Access Level */}
                                <section>
                                    <h2 className="text-[12px] font-bold text-slate-900 mb-2 uppercase tracking-wide">3. Access Level Required</h2>
                                    <div className="ml-2 space-y-2 px-1">
                                        <div className="flex gap-4">
                                            {['Basic User', 'Standard User', 'Manager / Admin Access'].map(lvl => (
                                                <div key={lvl} className="flex items-center gap-2">
                                                    <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center font-bold ${data.accessLevel === lvl ? 'bg-slate-100 italic' : ''}`}>
                                                        {data.accessLevel === lvl && <span className="text-[10px]">✓</span>}
                                                    </div>
                                                    <span className="text-[10.5px] font-medium text-slate-800">{lvl}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="flex items-end gap-2 text-[10.5px] font-bold text-slate-900">
                                            <span className="whitespace-nowrap">Restricted Access (Confidential Roles):</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.restrictedRolesDetailed}</span>
                                        </div>
                                    </div>
                                </section>

                                {/* 4. Personal Device */}
                                <section>
                                    <h2 className="text-[12px] font-bold text-slate-900 mb-2 uppercase tracking-wide">4. Personal Device Declaration (If applicable)</h2>
                                    <div className="ml-2 space-y-2 px-1 text-[10.5px]">
                                        <div className="flex items-end gap-2 font-bold text-slate-900">
                                            <span className="whitespace-nowrap">Device Type:</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.deviceType}</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                                            <div className="flex items-end gap-2 font-bold text-slate-900">
                                                <span className="whitespace-nowrap">Serial No:</span>
                                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.serialNo}</span>
                                            </div>
                                            <div className="flex items-end gap-2 font-bold text-slate-900">
                                                <span className="whitespace-nowrap">Model No:</span>
                                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.modelNo}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-end gap-2 font-bold text-slate-900">
                                            <span className="whitespace-nowrap">Software Installed:</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.softwareInstalled}</span>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center font-bold ${data.usePersonalDevice ? 'bg-slate-100 italic' : ''}`}>
                                                {data.usePersonalDevice && <span className="text-[10px]">✓</span>}
                                            </div>
                                            <span className="text-[10.5px] font-medium text-slate-800 italic truncate">Employee requests to use a personal laptop/mobile for Company work.</span>
                                        </div>
                                        <div className="mt-1 space-y-1 text-[9px] text-slate-700 font-bold border-t border-slate-100 pt-1">
                                            <p className="uppercase text-slate-900 mb-1">Note:</p>
                                            <div className="flex gap-2">
                                                <span className="text-black text-[12px] leading-none">•</span>
                                                <p>Personal devices <strong>must be checked and cleared by the IT Team</strong> before use.</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <span className="text-black text-[12px] leading-none">•</span>
                                                <p>No personal software/apps may be used for company work without approval.</p>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </div>

                            {/* 5. Physical Assets */}
                            <section className="page-break-inside-avoid">
                                <h2 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">5. Physical Assets & Stationery</h2>
                                <div className="px-1 overflow-x-auto">
                                    <table className="w-full border-collapse border-y-[1.5px] border-slate-900 text-[10px]">
                                        <thead>
                                            <tr className="bg-slate-50 border-y border-slate-900">
                                                <th className="px-2 py-1.5 text-center uppercase font-bold text-slate-900 border-x border-slate-900 w-12">S No.</th>
                                                <th className="px-2 py-1.5 text-left uppercase font-bold text-slate-900 border-r border-slate-900">Asset Name</th>
                                                <th className="px-2 py-1.5 text-left uppercase font-bold text-slate-900 border-r border-slate-900 w-[25%]">Description</th>
                                                <th className="px-2 py-1.5 text-center uppercase font-bold text-slate-900 border-r border-slate-900 w-16">Quantity</th>
                                                <th className="px-2 py-1.5 text-left uppercase font-bold text-slate-900 border-r border-slate-900 w-24">Condition</th>
                                                <th className="px-2 py-1.5 text-left uppercase font-bold text-slate-900 border-r border-slate-900 font-sans">Remarks</th>
                                            </tr>
                                        </thead>
                                        <tbody className="border-b border-slate-900">
                                            {(data.assets || []).map((a: any, i: number) => (
                                                <tr key={i} className="border-b border-slate-300 last:border-b-0 min-h-[22px]">
                                                    <td className="px-2 py-1 text-center font-bold border-x border-slate-900">{i + 1}</td>
                                                    <td className="px-2 py-1 font-bold text-slate-900 border-r border-slate-900">{a.name}</td>
                                                    <td className="px-2 py-1 border-r border-slate-900 italic">{a.desc}</td>
                                                    <td className="px-2 py-1 text-center border-r border-slate-900 font-bold">{a.qty}</td>
                                                    <td className="px-2 py-1 border-r border-slate-900 truncate">{a.cond}</td>
                                                    <td className="px-2 py-1 border-r border-slate-900 font-sans italic text-[9px]">{a.remarks}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </section>

                            {/* 6. IT Dept Section */}
                            <section className="bg-white border-2 border-slate-900 p-3 rounded-[2px] page-break-inside-avoid">
                                <h2 className="text-[12px] font-bold text-[#0d3c68] mb-4 uppercase tracking-wide border-b border-slate-200 pb-1 flex justify-between items-center">
                                    6. IT Department Section (For IT Use Only)
                                </h2>
                                <div className="space-y-4 px-1">
                                    <div className="grid grid-cols-2 gap-x-12">
                                        <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                            <span className="whitespace-nowrap">Processed By (IT Staff Name):</span>
                                            <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.processedBy}</span>
                                        </div>
                                        <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                            <span className="whitespace-nowrap">Access Created On:</span>
                                            <span className="border-b border-black flex-1 px-1 data-value min-h-[1.2rem] text-center">{data.accessCreatedOn}</span>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-x-12">
                                        <div className="space-y-3">
                                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                                <span className="whitespace-nowrap">Laptop No.:</span>
                                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.itemsIssued?.laptopNo}</span>
                                            </div>
                                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                                <span className="whitespace-nowrap">Mobile Device:</span>
                                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.itemsIssued?.mobileDevice}</span>
                                            </div>
                                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                                <span className="whitespace-nowrap">Social Media Account:</span>
                                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem] italic">{data.itemsIssued?.socialMediaAccount}</span>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-2 text-[10px] items-start pt-1 font-bold text-slate-800">
                                            {[
                                                { label: 'Charger', val: data.itemsIssued?.charger },
                                                { label: 'Software Installed', val: data.itemsIssued?.softwareInstalledIT },
                                                { label: 'Email Account Created', val: data.itemsIssued?.emailAccountCreated },
                                                { label: 'Wi-Fi Credentials', val: data.itemsIssued?.wifiCredentials },
                                            ].map(item => (
                                                <div key={item.label} className="flex items-center gap-2">
                                                    <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${item.val ? 'bg-slate-100 italic' : ''}`}>
                                                        {item.val && <span className="text-[10px]">✓</span>}
                                                    </div>
                                                    <span className="truncate">{item.label}</span>
                                                </div>
                                            ))}
                                            <div className="flex items-end gap-2 col-span-2 mt-1">
                                                <div className={`w-3.5 h-3.5 border border-black flex items-center justify-center ${data.itemsIssued?.anyOtherIT ? 'bg-slate-100 italic' : ''}`}>
                                                    {data.itemsIssued?.anyOtherIT && <span className="text-[10px]">✓</span>}
                                                </div>
                                                <span className="whitespace-nowrap">Any Other:</span>
                                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.itemsIssued?.anyOtherIT}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2 pt-1 border-t border-dashed border-slate-300">
                                        <span className="text-[11px] font-bold text-slate-900">Remarks:</span>
                                        <div className="border-b border-black w-full min-h-[2.5rem] px-2 data-value text-[10px] italic">{data.itRemarks}</div>
                                    </div>
                                </div>
                            </section>

                            <div className="border-t border-slate-900 my-4"></div>

                            {/* 7. Responsibility */}
                            <section className="text-[9pt] leading-[1.3] space-y-4">
                                <h2 className="text-[12px] font-bold text-slate-900 uppercase tracking-tight text-center">
                                    EMPLOYEE RESPONSIBILITY & LIABILITY ACCEPTANCE
                                </h2>
                                <div className="px-1 space-y-3 text-slate-900 font-medium">
                                    <p>
                                        I, <span className="border-b border-black px-2 data-value uppercase min-w-[150px]">{data.candidateName}</span> (Employee Name), hereby acknowledge, declare, and agree as follows:
                                    </p>
                                    <ol className="list-decimal ml-6 space-y-2 text-justify">
                                        <li>I accept <strong>full personal responsibility and legal accountability</strong> for the proper, lawful, and compliant use of all Company-issued assets, including (but not limited to) email ID, mobile number/SIM, software access, digital accounts, stationery, and any other tools or resources provided to me.</li>
                                        <li>Any communication, message, email, file, or content transmitted from my <strong>Company-issued email ID, mobile number/SIM, or digital access shall be deemed to have been sent by me</strong>, and I shall be solely and fully responsible for its implications, legal consequences, and liabilities.</li>
                                        <li>I shall not use Company assets or communication channels for any <strong>unauthorised, illegal, unethical, defamatory, fraudulent, or non-business purposes</strong>, and I understand that any such misuse will constitute a serious breach of Company policy.</li>
                                        <li>I shall <strong>not share, disclose, forward, or permit access</strong> to any login credentials, passwords, OTPs, SIM details, confidential information, or system access with any third person under any circumstances.</li>
                                        <li>I acknowledge that the Company may monitor, audit, log, and review any communication or activity carried out using its systems, networks, or accounts for security, compliance, and investigation purposes.</li>
                                        <li>I understand and agree that any misuse, data leakage, policy violation, or wrongful act committed using Company equipment, email ID, SIM, or digital access—whether intentional or due to negligence—shall make me personally liable for disciplinary action, financial recovery, termination of employment, and legal proceedings under applicable Indian laws, including IT Act 2000 and IPC provisions relating to breach of trust and data misuse.</li>
                                        <li>All assets issued to me remain the exclusive property of the Company, and I shall return them in good working condition upon demand, resignation, or termination. Failure to return may result in recovery from my dues.</li>
                                        <li>I confirm that I have read, understood, and agree to abide by all IT Policies, HR Policies, Confidentiality & Data Protection Obligations, and any violation shall attract penalties as determined by the Company.</li>
                                    </ol>
                                </div>
                            </section>

                            {/* Employee Declaration */}
                            <section className="mt-6 space-y-4 print:page-break-before-always">
                                <h3 className="text-[12px] font-bold text-slate-900 uppercase">Employee Declaration</h3>
                                <p className="text-[10px] text-slate-800 font-medium italic">
                                    I hereby declare that I have read this statement in full, understood its legal implications, and voluntarily agree to be bound by its terms.
                                </p>
                                <div className="grid grid-cols-2 gap-x-12 gap-y-4 mt-2 pt-4">
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap">Employee Name:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value uppercase min-h-[1.2rem]">{data.candidateName}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap">Employee Signature:</span>
                                        <div className="border-b border-black flex-1 min-h-[1.5rem]"></div>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap">Signature Date:</span>
                                        <span className="border-b border-black w-40 px-2 data-value min-h-[1.2rem] text-center">{data.signatureDate}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap">Signature Place:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">Mohan Nagar, Ghaziabad</span>
                                    </div>
                                </div>
                            </section>

                            <div className="border-t border-slate-900 my-4"></div>

                            {/* 6. Department Head Approval */}
                            <section className="space-y-4">
                                <h2 className="text-[12px] font-bold text-slate-900 uppercase tracking-tight">6. Department Head Approval</h2>
                                <p className="text-[10px] text-slate-800 font-medium italic">
                                    I confirm the above access is required for the employee's job role.
                                </p>
                                <div className="grid grid-cols-2 gap-x-12 gap-y-4 mt-2">
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap">Name:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value font-black uppercase">Vijay Sharma(MD)</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap">Designation:</span>
                                        <span className="border-b border-black flex-1 px-2 data-value">Managing Director</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap">Signature:</span>
                                        <div className="border-b border-black flex-1 min-h-[1.5rem]"></div>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap">Date:</span>
                                        <div className="border-b border-black w-40 min-h-[1.5rem]"></div>
                                    </div>
                                </div>
                            </section>

                            <div className="border-t border-slate-900 my-4"></div>

                            {/* 8. IT Manager Final Verification */}
                            <section className="space-y-4 pb-8">
                                <h2 className="text-[12px] font-bold text-slate-900 uppercase tracking-tight">8. IT Manager Final Verification</h2>
                                <p className="text-[10px] text-slate-800 font-medium italic">
                                    All requested access has been successfully configured and verified.
                                </p>
                                <div className="grid grid-cols-3 gap-6 mt-2">
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap">IT Manager Name:</span>
                                        <div className="border-b border-black flex-1 min-h-[1.5rem]"></div>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap">Signature:</span>
                                        <div className="border-b border-black flex-1 min-h-[1.5rem]"></div>
                                    </div>
                                    <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                        <span className="whitespace-nowrap">Date:</span>
                                        <div className="border-b border-black flex-1 min-h-[1.5rem]"></div>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
            
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
                
                @media screen {
                    .data-value { color: #0f172a; }
                }

                @media print {
                    @page { 
                        margin: 5mm; 
                        size: A4; 
                    }
                    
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
                        font-family: 'Calibri', 'Inter', 'Segoe UI', Arial, sans-serif;
                    }
                    
                    .page-container { 
                        background: white !important; 
                        padding: 0 !important; 
                    }
                    
                    .no-print { display: none !important; }
                    
                    div, section, p, ul, li, table, tbody, thead, td, th { 
                        background: transparent !important;
                    }
                    
                    .bg-slate-50, .bg-slate-100 {
                        background-color: transparent !important;
                    }
                    
                    .data-value { 
                        color: black !important; 
                        font-family: 'Calibri', 'Inter', 'Segoe UI', Arial, sans-serif !important;
                        font-weight: 500 !important;
                        padding-bottom: 2px !important;
                        line-height: 1 !important;
                        background: transparent !important;
                    }
                    
                    .font-black { font-weight: 700 !important; }
                    .font-bold { font-weight: 600 !important; }
                    
                    /* Prevent page breaks inside these elements */
                    .page-break-inside-avoid,
                    section.page-break-inside-avoid,
                    table {
                        page-break-inside: avoid !important;
                        break-inside: avoid !important;
                    }
                    
                    /* Keep table rows together */
                    tr {
                        page-break-inside: avoid !important;
                        break-inside: avoid !important;
                    }
                }

                .font-poppins { font-family: 'Poppins', sans-serif; }
                .data-value {
                    display: inline-block;
                    vertical-align: bottom;
                }
            `}</style>
        </div>
    );
}