import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';
import { probationReviewApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';

const EVALUATION_CRITERIA = [
    { id: 1, title: "Job Knowledge & Skills", description: "Understanding of role, processes, and required skills" },
    { id: 2, title: "Quality of Work", description: "Accuracy, attention to detail, and output quality" },
    { id: 3, title: "Productivity & Timeliness", description: "Ability to meet deadlines and manage workload" },
    { id: 4, title: "Communication & Coordination", description: "Communication with team, seniors, and clients" },
    { id: 5, title: "Discipline & Attendance", description: "Punctuality, attendance, and adherence to company policies" },
    { id: 6, title: "Initiative & Attitude", description: "Willingness to learn, take responsibility, and show ownership" },
    { id: 7, title: "Compliance & Conduct", description: "Adherence to Company policies, Code of Conduct, IT & confidentiality rules" }
];

const RATINGS = ["Excellent", "Good", "Average", "Needs Improvement"];
const COMPLIANCE_RATINGS = ["Fully Compliant", "Partially Compliant", "Non-compliant"];

export default function ProbationReviewPrint() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchDetail(id);
    }, [id]);

    const fetchDetail = async (recId: string) => {
        try {
            const res = await probationReviewApi.getById(recId);
            setData(res);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load probation review details');
        } finally {
            setLoading(false);
        }
    };

    const handlePrint = () => window.print();

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-[#0d3c68]" />
                <p className="text-slate-500 font-medium">Loading probation review...</p>
            </div>
        );
    }

    if (!data) return <div className="p-10 text-center font-bold text-red-500">Data not found</div>;

    const evals: any[] = data.evaluations || [];

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header - Hidden on print */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins">PROBATION REVIEW FORM</h1>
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
                    PRINT PROBATION REVIEW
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
                        <h1 className="text-[14px] font-bold text-[#0d3c68] tracking-wider uppercase">PROBATION REVIEW FORM</h1>
                        <span className="text-[10px] font-bold text-slate-600">(To be completed at the end of the probation period)</span>
                    </div>

                    {/* 1. EMPLOYEE INFORMATION */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">1. Employee Information</h3>
                        <div className="space-y-3 px-1">
                            <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Employee Name:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.candidateName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Unique ID:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.uniqueId}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Department:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.department}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Designation:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.designation}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-40">Joining Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.joiningDate}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-32">Review Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.reviewDate}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900 col-span-2">
                                    <span className="whitespace-nowrap w-40">Reporting Manager:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.reportingManager}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 2. PERFORMANCE EVALUATION */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">2. Performance Evaluation</h3>
                        <div className="space-y-4 px-1">
                            {EVALUATION_CRITERIA.map((criterion, idx) => {
                                const ev = evals[idx] || {};
                                const ratings = criterion.id === 7 ? COMPLIANCE_RATINGS : RATINGS;
                                return (
                                    <div key={criterion.id} className="space-y-1">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="min-w-[45%]">
                                                <h4 className="text-[11px] font-bold text-slate-900">{criterion.id}. {criterion.title}</h4>
                                                <p className="text-[9.5px] italic text-slate-600">{criterion.description}</p>
                                            </div>
                                            <div className="flex flex-wrap gap-4">
                                                {ratings.map(rate => (
                                                    <div key={rate} className="flex items-center gap-1.5 shrink-0">
                                                        <div className={cn("w-3.5 h-3.5 border border-black flex items-center justify-center", ev.rating === rate && "bg-black")}>
                                                            {ev.rating === rate && <span className="text-[8px] text-white">✓</span>}
                                                        </div>
                                                        <span className="text-[9.5px] font-medium leading-none">{rate}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="flex gap-2 mt-0.5">
                                            <span className="text-[9.5px] font-bold text-slate-900 whitespace-nowrap">Comments:</span>
                                            <div className="flex-1 border-b border-black min-h-[1.1rem] px-1 data-value text-[9.5px]">{ev.comments}</div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {/* 3. OVERALL ASSESSMENT */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">3. Overall Assessment</h3>
                        <div className="px-1 space-y-3">
                            <div className="flex flex-wrap gap-6">
                                {["Exceeds expectations", "Meets expectations", "Needs improvement", "Unsatisfactory"].map(assessment => (
                                    <div key={assessment} className="flex items-center gap-1.5">
                                        <div className={cn("w-3.5 h-3.5 border border-black flex items-center justify-center", data.overallAssessment === assessment && "bg-black")}>
                                            {data.overallAssessment === assessment && <span className="text-[8px] text-white">✓</span>}
                                        </div>
                                        <span className="text-[9.5px] font-medium">{assessment}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap">Overall Remarks:</span>
                                <div className="flex-1 border-b border-black min-h-[1.2rem] px-1 data-value text-[9.5px]">{data.overallRemarks}</div>
                            </div>
                        </div>
                    </section>

                    {/* 4. FINAL RECOMMENDATION */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">4. Final Recommendation</h3>
                        <div className="px-1 space-y-3">
                            <div className="flex flex-wrap gap-8">
                                {["Confirm Employment", "Extend Probation", "Terminate Employment"].map(rec => (
                                    <div key={rec} className="flex items-center gap-1.5">
                                        <div className={cn("w-3.5 h-3.5 border border-black flex items-center justify-center", data.finalRecommendation === rec && "bg-black")}>
                                            {data.finalRecommendation === rec && <span className="text-[8px] text-white">✓</span>}
                                        </div>
                                        <span className="text-[9.5px] font-medium">{rec}</span>
                                    </div>
                                ))}
                            </div>
                            {data.finalRecommendation === "Extend Probation" && (
                                <div className="flex gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap">Duration:</span>
                                    <div className="w-32 border-b border-black px-1 data-value text-[9.5px]">{data.extensionDuration}</div>
                                </div>
                            )}
                            <div className="flex gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap">Comments:</span>
                                <div className="flex-1 border-b border-black min-h-[1.2rem] px-1 data-value text-[9.5px]">{data.recommendationComments}</div>
                            </div>
                        </div>
                    </section>

                    {/* 5. EMPLOYEE ACKNOWLEDGEMENT */}
                    <section className="mb-6 pt-2">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">5. Employee Acknowledgement</h3>
                        <div className="px-1">
                            <p className="text-[10px] italic text-slate-800 mb-4">
                                I acknowledge that this probation review has been discussed with me and I understand the feedback shared.
                            </p>
                            <div className="grid grid-cols-2 gap-x-12 mb-6">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-48">Employee Name & Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 min-h-[1.2rem]"></span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-12">Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.employeeAckDate}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 6. MANAGER & HR APPROVAL */}
                    <section className="mb-6">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">6. Manager & HR Approval</h3>
                        <div className="space-y-5 px-1">
                            <div className="grid grid-cols-2 gap-x-12">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-48">Reporting Manager Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 min-h-[1.2rem]"></span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-12">Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.reportingManagerDate}</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-x-12">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-48">HR Name & Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.hrName}</span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-12">Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.hrDate}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* NOTE */}
                    <section className="mt-6 pt-4 border-t border-slate-300">
                        <p className="text-[9.5px] font-bold text-slate-900 mb-0.5">Note:</p>
                        <p className="text-[9px] leading-snug text-slate-700 italic">
                            This review is conducted as per Company HR policy. Confirmation, extension, or termination shall be governed strictly by Company rules and applicable laws. This document does not override the Appointment Letter or Employment Agreement.
                        </p>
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
        
        .data-value { 
            font-family: 'Calibri', 'Inter', 'Segoe UI', sans-serif; 
            font-weight: 600;
            background: transparent !important;
        }
    }
            `}</style>
        </div>
    );
}
