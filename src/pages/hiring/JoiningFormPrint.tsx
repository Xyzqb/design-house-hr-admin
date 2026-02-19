import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';
import { joiningApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';

export default function JoiningFormPrint() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchDetail(id);
    }, [id]);

    const fetchDetail = async (formId: string) => {
        try {
            const res = await joiningApi.getById(formId);
            setData(res);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load joining form details');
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
                <p className="text-slate-500 font-medium">Loading joining sheet...</p>
            </div>
        );
    }

    if (!data) return <div className="p-20 text-center">Data not found</div>;

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header - Hidden on print */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins">EMPLOYEE JOINING FORM</h1>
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
            <div className="max-w-[900px] mx-auto bg-white shadow-lg print:shadow-none min-h-[1050px]">
                <div className="print:p-[5mm] p-10 text-black font-sans leading-tight">

                    {/* Standard Header Image */}
                    <div className="mb-2">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain max-h-[100px]" />
                    </div>

                    {/* Title Section matching Document Checklist */}
                    <div className="border-b-[1pt] border-black pb-0.5 mb-4 flex justify-between items-end gap-2">
                        <h1 className="text-[14px] font-bold text-[#ed7d31] tracking-tight uppercase">EMPLOYEE JOINING FORM</h1>
                        <span className="text-[10px] font-medium italic text-black whitespace-nowrap mb-0.5">
                            (To be filled on the first day of joining)
                        </span>
                    </div>

                    {/* 1. PERSONAL DETAILS */}
                    <section className="mb-5">
                        <h3 className="text-[11px] font-bold text-black mb-2 uppercase tracking-tight">1. PERSONAL DETAILS</h3>
                        <div className="space-y-2 px-1">
                            <div className="grid grid-cols-[1fr,1fr] gap-x-8 gap-y-2">
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-48 font-medium">1. Full Name (as per Aadhaar):</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.fullName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-16 font-medium">Gender:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 text-center font-semibold">{data.gender}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-48 font-medium">2. Father's / Mother's Name:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.fatherMotherName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-24 font-medium">Date of Birth:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 text-center font-semibold">
                                        {data.dob ? new Date(data.dob).toLocaleDateString('en-GB') : ''}
                                    </span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-28 font-medium">3. Blood Group:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 text-center font-semibold">{data.bloodGroup}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-28 font-medium">Marital Status:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 text-center font-semibold">{data.maritalStatus}</span>
                                </div>
                            </div>
                            <div className="flex items-end gap-2 text-[10px]">
                                <span className="w-20 font-medium">Nationality:</span>
                                <span className="border-b border-black w-32 data-value min-h-[16px] px-1 font-semibold">Indian</span>
                            </div>
                        </div>
                    </section>

                    {/* 2. CONTACT DETAILS */}
                    <section className="mb-5">
                        <h3 className="text-[11px] font-bold text-black mb-2 uppercase tracking-tight">2. CONTACT DETAILS</h3>
                        <div className="space-y-2.5 px-1">
                            <div className="grid grid-cols-[1fr,1fr] gap-x-8 gap-y-2.5">
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-32 font-medium">1. Current Address:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1">{data.currentAddress}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-32 font-medium">3. Personal Email ID:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.personalEmailId}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-32 font-medium">2. Mobile Number:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 text-center font-semibold">{data.mobileNumber}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-32 font-medium">Alternate Number:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 text-center font-semibold">{data.alternateNumber}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 3. POSITION & EMPLOYMENT */}
                    <section className="mb-5">
                        <h3 className="text-[11px] font-bold text-black mb-2 uppercase tracking-tight">3. POSITION & EMPLOYMENT DETAILS</h3>
                        <div className="space-y-2.5 px-1">
                            <div className="grid grid-cols-[1fr,1fr] gap-x-8 gap-y-2.5">
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-24 font-medium">1. Designation:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.designation}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-24 font-medium">Department:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.department}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-24 font-medium">2. Joining Date:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">
                                        {data.joiningDate ? new Date(data.joiningDate).toLocaleDateString('en-GB') : ''}
                                    </span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-28 font-medium">Reporting Manager:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.reportingManager}</span>
                                </div>
                            </div>
                            <div className="flex items-end gap-2 text-[10px]">
                                <span className="w-28 font-medium">3. Work Location:</span>
                                <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">Head Office (Mohannagar, Ghaziabad)</span>
                            </div>
                            <div className="flex items-center gap-6 text-[10px] pt-1">
                                <span className="font-medium">4. Employee Category:</span>
                                <div className="flex gap-4">
                                    {['Full-Time', 'Part-Time', 'Contract', 'Intern'].map((cat) => (
                                        <div key={cat} className="flex items-center gap-1.5">
                                            <div className="w-3.5 h-3.5 border border-black flex items-center justify-center bg-white">
                                                {data.employeeCategory === cat && <span className="text-[10px] font-bold">✓</span>}
                                            </div>
                                            <span className="text-[10px] font-medium">{cat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 4. IDENTIFICATION DETAILS */}
                    <section className="mb-5">
                        <h3 className="text-[11px] font-bold text-black mb-2 uppercase tracking-tight">4. IDENTIFICATION DETAILS</h3>
                        <div className="space-y-2.5 px-1">
                            <div className="grid grid-cols-[1fr,1fr] gap-x-8 gap-y-2.5">
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-32 font-medium">1. Aadhaar Number:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.aadhaarNumber}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-44 font-medium">Driving License (if applicable):</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1">{data.drivingLicense}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-32 font-medium">2. PAN Number:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.panNumber}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-44 font-medium">Passport Number (if applicable):</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1">{data.passportNumber}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 5. BANK ACCOUNT DETAILS */}
                    <section className="mb-5">
                        <h3 className="text-[11px] font-bold text-black mb-2 uppercase tracking-tight">5. BANK ACCOUNT DETAILS <span className="font-normal italic">(For Salary Processing)</span></h3>
                        <div className="space-y-2.5 px-1">
                            <div className="flex items-end gap-2 text-[10px]">
                                <span className="w-44 font-medium">1. Account Holder Name:</span>
                                <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.accountHolderName}</span>
                            </div>
                            <div className="grid grid-cols-[1fr,1fr] gap-x-8 gap-y-2.5">
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-24 font-medium">2. Bank Name:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.bankName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-24 font-medium">Branch Name:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.branchName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-28 font-medium">3. Account Number:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.accountNumber}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-24 font-medium">IFSC Code:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.ifscCode}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 6. EMERGENCY CONTACT DETAILS */}
                    <section className="mb-5">
                        <h3 className="text-[11px] font-bold text-black mb-2 uppercase tracking-tight">6. EMERGENCY CONTACT DETAILS</h3>
                        <div className="space-y-2.5 px-1">
                            <div className="grid grid-cols-[1fr,1fr] gap-x-8 gap-y-2.5">
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-16 font-medium">1. Name:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.emergencyName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-44 font-medium">Relationship with Candidate:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1">{data.emergencyRelationship}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-32 font-medium">2. Mobile Number:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 font-semibold">{data.emergencyMobile}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[10px]">
                                    <span className="w-28 font-medium">Alternate No.:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[16px] px-1">{data.emergencyAlternate}</span>
                                </div>
                            </div>
                            <div className="flex items-end gap-2 text-[10px]">
                                <span className="w-16 font-medium">Address:</span>
                                <span className="border-b border-black flex-1 data-value min-h-[16px] px-1">{data.emergencyAddress}</span>
                            </div>
                        </div>
                    </section>


                    {/* 7. EDUCATION DETAILS */}
                    <section className="mb-2">
                        <h3 className="text-[11px] font-bold text-black mb-2 uppercase tracking-tight">6. EMERGENCY CONTACT DETAILS</h3>
                        <div className="px-1">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="border-b border-black">
                                        <th className="py-0.5 text-[10px] font-bold text-left w-1/4">Qualification</th>
                                        <th className="py-0.5 text-[10px] font-bold text-left">Institution / University</th>
                                        <th className="py-0.5 text-[10px] font-bold text-center w-28">Year of Passing</th>
                                        <th className="py-0.5 text-[10px] font-bold text-center w-20">%/Grade</th>
                                        <th className="py-0.5 text-[10px] font-bold text-center w-28">Submittals(Y/N)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.education.map((edu: any) => (
                                        <tr key={edu.id}>
                                            <td className="py-1 text-[10px] font-medium">{edu.qualification}</td>
                                            <td className="py-1 px-1">
                                                <div className="w-full min-h-[14px] px-1 data-value">{edu.institution}</div>
                                            </td>
                                            <td className="py-1 px-1">
                                                <div className="w-full min-h-[14px] px-1 text-center data-value">{edu.year}</div>
                                            </td>
                                            <td className="py-1 px-1">
                                                <div className="w-full min-h-[14px] px-1 text-center data-value">{edu.percentage}</div>
                                            </td>
                                            <td className="py-1 px-1">
                                                <div className="w-full min-h-[14px] px-1 text-center data-value">{edu.submittals}</div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* 8. PREVIOUS EMPLOYMENT */}
                    <section className="mb-5 pt-4">
                        <h3 className="text-[11px] font-bold text-black mb-2 uppercase tracking-tight">8. PREVIOUS EMPLOYMENT DETAILS</h3>
                        <div className="space-y-2.5 px-1">
                            <div className="flex items-end gap-2 text-[10px]">
                                <span className="w-36 font-medium">1. Last Employer Name:</span>
                                <span className="border-b border-black flex-1 data-value min-h-[16px] px-1">{data.lastEmployerName}</span>
                                <span className="w-24 pl-4 font-medium">Designation:</span>
                                <span className="border-b border-black w-40 data-value min-h-[16px] px-1">{data.lastDesignation}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[10px]">
                                <span className="w-32 font-medium">2. Date of Joining:</span>
                                <span className="border-b border-black w-36 data-value min-h-[16px] px-1 text-center">
                                    {data.lastDoj ? new Date(data.lastDoj).toLocaleDateString('en-GB') : ''}
                                </span>
                                <span className="w-32 pl-4 font-medium">Date of Leaving:</span>
                                <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 text-center">
                                    {data.lastDol ? new Date(data.lastDol).toLocaleDateString('en-GB') : ''}
                                </span>
                            </div>
                            <div className="flex items-end gap-2 text-[10px]">
                                <span className="w-32 font-medium">3. Total Experience:</span>
                                <span className="border-b border-black w-36 data-value min-h-[16px] px-1 text-center">{data.totalExperience}</span>
                                <span className="w-24 pl-4 font-medium">Last Salary:</span>
                                <span className="border-b border-black flex-1 data-value min-h-[16px] px-1 text-center">{data.lastSalary}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[10px]">
                                <span className="w-36 font-medium">4. Reason for Leaving:</span>
                                <span className="border-b border-black flex-1 data-value min-h-[16px] px-1">{data.reasonForLeaving}</span>
                            </div>
                        </div>
                    </section>

                    {/* 9. DOCUMENT STATUS */}
                    <section className="mb-5">
                        <div className="flex items-center justify-between border-y border-black py-0.5 mb-2">
                            <h3 className="text-[11px] font-bold text-black uppercase tracking-tight">9. DOCUMENT SUBMISSION STATUS</h3>
                            <span className="text-[9px] font-medium italic">(Self-attested copies + Originals for verification)</span>
                        </div>
                        <div className="grid grid-cols-2 gap-x-12 px-1">
                            <div className="space-y-1">
                                {data.docs.slice(0, 4).map((doc: any, i: number) => (
                                    <div key={doc.id} className="grid grid-cols-[1fr_50px] items-center text-[10px] gap-2">
                                        <span className="font-medium">{doc.id}. {doc.name}:</span>
                                        <div className="w-3.5 h-3.5 border border-black flex items-center justify-center bg-white mx-auto">
                                            {doc.status === 'Yes' ? <span className="font-bold">✓</span> : null}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="space-y-1">
                                {data.docs.slice(4).map((doc: any, i: number) => (
                                    <div key={doc.id} className="grid grid-cols-[1fr_50px] items-center text-[10px] gap-2">
                                        <span className="font-medium">{doc.id}. {doc.name}:</span>
                                        <div className="w-3.5 h-3.5 border border-black flex items-center justify-center bg-white mx-auto">
                                            {doc.status === 'Yes' ? <span className="font-bold">✓</span> : null}
                                        </div>
                                    </div>
                                ))}
                                <div className="flex items-end gap-2 text-[10px] pt-1">
                                    <span className="font-bold underline italic">8. Verified By:</span>
                                    <span className="border-b border-black flex-1 data-value min-h-[14px] px-1 pb-0.5">{data.verifiedBy}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 10. DECLARATIONS */}
                    <section className="mb-5 pt-2 border-t border-black">
                        <h3 className="text-[11px] font-bold text-black mb-2 uppercase tracking-tight">10. DECLARATIONS</h3>
                        <div className="space-y-4">
                            <div>
                                <h4 className="text-[10px] font-bold mb-0.5 underline">10.1 Employee Declaration</h4>
                                <p className="text-[10px] leading-snug italic text-slate-800">
                                    I hereby declare that all information provided in this form is true, complete, and correct to the best of my knowledge. I understand that any false or misleading information may lead to termination of my employment.
                                </p>
                            </div>

                            <div className="flex justify-between items-end pt-1">
                                <div className="flex flex-col gap-0.5 w-[200px]">
                                    <div className="border-b border-black h-6"></div>
                                    <span className="text-[9px] font-bold uppercase">Name & Signature:</span>
                                </div>
                                <div className="flex flex-col gap-0.5 w-[140px]">
                                    <div className="border-b border-black h-6 flex items-end px-2 data-value text-[10px]">
                                        {data.employeeSignDate ? new Date(data.employeeSignDate).toLocaleDateString('en-GB') : ''}
                                    </div>
                                    <span className="text-[9px] font-bold uppercase text-center">Date:</span>
                                </div>
                            </div>

                            <div className="pt-2">
                                <h4 className="text-[10px] font-bold mb-1 underline">10.2 HR Verification & Approval</h4>
                                <div className="grid grid-cols-2 gap-x-12 gap-y-2">
                                    <div className="flex items-end gap-2 text-[10px]">
                                        <span className="font-bold whitespace-nowrap">HR Verification Completed By:</span>
                                        <span className="border-b border-black flex-1 data-value min-h-[16px] px-1">{data.hrVerifiedBy}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[10px]">
                                        <span className="font-bold whitespace-nowrap">Designation:</span>
                                        <span className="border-b border-black flex-1 data-value min-h-[16px] px-1">{data.hrDesignation}</span>
                                    </div>
                                    <div className="flex items-end gap-2 text-[10px] col-span-2">
                                        <span className="font-bold whitespace-nowrap">HR Remarks (if any):</span>
                                        <span className="border-b border-black flex-1 data-value min-h-[16px] px-1">{data.hrRemarks}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Footer like Step 3 */}
                    <div className="mt-12 text-[9px] text-slate-400 font-medium italic border-t border-slate-100 pt-2 flex justify-between no-print">
                        <span>© Design House India Pvt Ltd | Confidential Employee Record</span>
                        <span>Ref: DHIPL/HR/JOINING/V2</span>
                    </div>
                </div>
            </div>

            {/* Print Styles */}
            <style>{`
                @media print {
                    @page {
                        size: A4;
                        margin: 0 !important;
                    }
                    * { 
                        box-sizing: border-box !important; 
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                        background: transparent !important;
                    }
                    html, body, #root, .page-container, main {
                        background: white !important;
                        overflow: visible !important;
                        height: auto !important;
                        padding: 0 !important;
                        margin: 0 !important;
                    }
                    .no-print { display: none !important; }
                    .max-w-[900px] { 
                        width: 100% !important; 
                        max-width: 100% !important; 
                        margin: 0 !important;
                        padding: 0 !important;
                        box-shadow: none !important;
                        background: white !important;
                        display: block !important;
                    }
                    .print-page-break {
                        page-break-after: always;
                    }
                    section { 
                        page-break-inside: avoid; 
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
                    .font-bold {
                        font-weight: 700 !important;
                    }
                    table { border-collapse: collapse !important; }
                    .border-b { 
                        border-bottom-color: #000 !important; 
                        border-bottom-width: 1pt !important; 
                        border-bottom-style: solid !important;
                    }
                    .border-t { 
                        border-top-color: #000 !important; 
                        border-top-width: 1pt !important; 
                        border-top-style: solid !important;
                    }
                }
            `}</style>
        </div>
    );
}
