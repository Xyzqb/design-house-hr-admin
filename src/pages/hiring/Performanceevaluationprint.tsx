import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';
import { performanceEvaluationApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';

const RATING_OPTIONS: Record<string, { level: string; description: string }> = {
    '5': { level: 'Exceptional Performance', description: 'Consistently exceeds all expectations. Demonstrates exceptional skills, leadership, initiative, and delivers results of the highest quality with minimal supervision.' },
    '4': { level: 'Above Expectations', description: 'Frequently exceeds expectations. Shows strong competency, reliability, and contributes positively beyond assigned responsibilities.' },
    '3': { level: 'Meets Expectations', description: 'Consistently meets job requirements and performance standards. Performs duties effectively and reliably as per role expectations.' },
    '2': { level: 'Below Expectations', description: 'Performance occasionally falls short of expectations. Improvement required in specific areas; guidance and closer supervision needed.' },
    '1': { level: 'Poor Performance', description: 'Performance does not meet job requirements. Shows consistent gaps in skills, quality, or behaviour; immediate corrective action required.' },
};

const KPA_SECTIONS = [
    {
        id: 'job_knowledge',
        title: '1. Job Knowledge & Technical Skills',
        criteria: [
            { id: 'jk_role_understanding', label: 'Understanding of role & responsibilities' },
            { id: 'jk_technical_knowledge', label: 'Technical / functional knowledge' },
            { id: 'jk_quality', label: 'Accuracy & quality of work' },
            { id: 'jk_prob_solving', label: 'Ability to solve problems' },
        ]
    },
    {
        id: 'work_performance',
        title: '2. Work Performance & Productivity',
        criteria: [
            { id: 'wp_timely_completion', label: 'Timely completion of tasks' },
            { id: 'wp_achievement', label: 'Achievement of targets / KPIs' },
            { id: 'wp_workload', label: 'Ability to handle workload' },
            { id: 'wp_initiative', label: 'Initiative & ownership' },
        ]
    },
    {
        id: 'communication',
        title: '3. Communication & Teamwork',
        criteria: [
            { id: 'ct_communication', label: 'Communication skills (verbal/written)' },
            { id: 'ct_coordination', label: 'Coordination with team members' },
            { id: 'ct_reporting', label: 'Reporting & documentation' },
            { id: 'ct_behaviour', label: 'Professional behaviour' },
        ]
    },
    {
        id: 'discipline',
        title: '4. Discipline & Work Ethics',
        criteria: [
            { id: 'dw_punctuality', label: 'Punctuality & attendance' },
            { id: 'dw_compliance', label: 'Compliance with company policies' },
            { id: 'dw_integrity', label: 'Integrity & confidentiality' },
            { id: 'dw_respect', label: 'Respect towards seniors/colleagues' },
        ]
    },
    {
        id: 'learning',
        title: '5. Learning & Adaptability',
        criteria: [
            { id: 'la_willingness', label: 'Willingness to learn' },
            { id: 'la_adaptability', label: 'Adaptability to change' },
            { id: 'la_feedback', label: 'Acceptance of feedback' },
            { id: 'la_upgradation', label: 'Skill upgradation efforts' },
        ]
    }
];

const TRAINING_NEEDS = [
    'Technical Training',
    'Process / SOP Training',
    'Communication Skills',
    'Sales / Negotiation Skills',
    'Leadership Development',
];

const MANAGER_RECOMMENDATIONS = [
    'Confirm Employment',
    'Extend Probation',
    'Salary Increment Recommended',
    'Role Enhancement',
    'Performance Improvement Plan (PIP)',
    'No Change at Present',
];

const RATING_LABEL: Record<string, string> = {
    '1': '1 – Unsatisfactory',
    '2': '2 – Needs Improvement',
    '3': '3 – Good',
    '4': '4 – Very Good',
    '5': '5 – Outstanding',
};

export default function PerformanceEvaluationPrint() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchDetail(id);
    }, [id]);

    const fetchDetail = async (recId: string) => {
        try {
            const res = await performanceEvaluationApi.getById(recId);
            setData(res);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load performance evaluation details');
        } finally {
            setLoading(false);
        }
    };

    const handlePrint = () => window.print();

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-[#0d3c68]" />
                <p className="text-slate-500 font-medium">Loading performance evaluation...</p>
            </div>
        );
    }

    if (!data) return <div className="p-10 text-center font-bold text-red-500">Data not found</div>;

    const ratings: Record<string, string> = data.ratings || {};
    const remarks: Record<string, string> = data.remarks || {};
    const ratingScaleDefinitions: Record<string, string> = data.ratingScaleDefinitions || {};
    const trainingNeeds: string[] = data.trainingNeeds || [];
    const managerRecommendations: string[] = data.managerRecommendations || [];

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins">PERFORMANCE EVALUATION SHEET</h1>
            </div>

            {/* Controls */}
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
                    PRINT EVALUATION
                </button>
            </div>

            {/* Printable Sheet */}
            <div className="max-w-[900px] mx-auto bg-white shadow-lg print:shadow-none p-4 print:p-0">
                <div className="print:p-[5mm]">

                    {/* Header Image */}
                    <div className="mb-4">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain" />
                    </div>

                    {/* Title */}
                    <div className="border-b-2 border-slate-900 pb-1 mb-5 flex justify-between items-end">
                        <h1 className="text-[14px] font-bold text-[#0d3c68] tracking-wider uppercase">EMPLOYEE PERFORMANCE EVALUATION SHEET</h1>
                        <span className="text-[10px] font-bold text-slate-600">(For Annual / Half-Yearly / Probation Review)</span>
                    </div>

                    {/* A. EMPLOYEE INFORMATION */}
                    <section className="mb-5">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-2 uppercase tracking-wide">A. Employee Information</h3>
                        <div className="grid grid-cols-2 gap-x-12 gap-y-3 px-1">
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-36">Employee Name:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.1rem]">{data.employeeName}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">Unique ID (if issued):</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.1rem]">{data.employeeId}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-36">Department:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.1rem]">{data.department}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">Designation:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.1rem]">{data.designation}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-36">Joining Date:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.1rem]">{data.joiningDate}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">Review Period:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.1rem]">{data.reviewPeriod}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-36">Reporting Manager:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.1rem]">{data.reportingManager}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-40">Date of Evaluation:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.1rem]">{data.dateOfEvaluation}</span>
                            </div>
                        </div>
                    </section>

                    {/* B. PERFORMANCE RATING SCALE */}
                    <section className="mb-5">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-1.5 uppercase tracking-wide">B. Performance Rating Scale</h3>
                        <p className="text-[9px] italic text-slate-700 mb-2 px-1">
                            This rating scale is used to evaluate the employee's overall performance against defined responsibilities, targets, and behavioural expectations.
                        </p>
                        <table className="w-full border-collapse text-[9.5px]">
                            <thead>
                                <tr style={{ backgroundColor: '#0d3c68' }}>
                                    <th className="border border-slate-400 px-2 py-1 text-left font-bold text-white w-32">Rating</th>
                                    <th className="border border-slate-400 px-2 py-1 text-left font-bold text-white w-36">Performance Level</th>
                                    <th className="border border-slate-400 px-2 py-1 text-left font-bold text-white">Description</th>
                                </tr>
                            </thead>
                            <tbody>
                                {['5', '4', '3', '2', '1'].map((val) => {
                                    const defaultRating = RATING_OPTIONS[val];
                                    const desc = ratingScaleDefinitions[val] || defaultRating.description;
                                    const ratingLabel = val === '5' ? '5 – Outstanding' : val === '4' ? '4 – Very Good' : val === '3' ? '3 – Good' : val === '2' ? '2 – Needs Improvement' : '1 – Unsatisfactory';
                                    return (
                                        <tr key={val} className="even:bg-slate-50">
                                            <td className="border border-slate-300 px-2 py-1 font-bold text-[#0d3c68]">{ratingLabel}</td>
                                            <td className="border border-slate-300 px-2 py-1 font-medium">{defaultRating.level}</td>
                                            <td className="border border-slate-300 px-2 py-1 text-slate-700">{desc}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </section>

                    {/* C. KPA EVALUATION */}
                    <section className="mb-5 ">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-2 uppercase tracking-wide">C. Key Performance Areas (KPA) Evaluation</h3>
                        <div className="space-y-3 px-1">
                            {KPA_SECTIONS.map((section) => (
                                <div key={section.id}>
                                    <h4 className="text-[10px] font-bold text-slate-800 uppercase tracking-wide mb-1">{section.title}</h4>
                                    <table className="w-full border-collapse text-[9.5px]">
                                        <thead >
                                            <tr style={{ backgroundColor: '#0d3c68' }}>
                                                <th className="border border-slate-400 px-2 py-1 text-left font-bold text-white w-1/2">Criteria</th>
                                                <th className="border border-slate-400 px-2 py-1 text-left font-bold text-white w-24">Rating (1–5)</th>
                                                <th className="border border-slate-400 px-2 py-1 text-left font-bold text-white">Remarks</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {section.criteria.map((item, idx) => (
                                                <tr key={item.id} className={idx % 2 === 1 ? 'bg-slate-50' : ''}>
                                                    <td className="border border-slate-300 px-2 py-1.5 font-medium text-slate-700">{item.label}</td>
                                                    <td className="border border-slate-300 px-2 py-1.5 font-bold text-[#0d3c68] data-value">
                                                        {ratings[item.id] ? RATING_LABEL[ratings[item.id]] || ratings[item.id] : ''}
                                                    </td>
                                                    <td className="border border-slate-300 px-2 py-1.5 data-value text-slate-700">{remarks[item.id]}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* D. OVERALL PERFORMANCE SUMMARY */}
                    <section className="mb-5">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-2 uppercase tracking-wide">D. Overall Performance Summary</h3>
                        <table className="border-collapse text-[9.5px] w-80">
                            <thead>
                                <tr style={{ backgroundColor: '#0d3c68' }}>
                                    <th className="border border-slate-400 px-2 py-1 text-left font-bold text-white w-48">Parameter</th>
                                    <th className="border border-slate-400 px-2 py-1 text-left font-bold text-white w-32">Rating / Value</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border border-slate-300 px-2 py-1.5 font-medium text-slate-700">Overall Performance Rating</td>
                                    <td className="border border-slate-300 px-2 py-1.5 font-bold text-[#0d3c68] data-value">
                                        {data.overallRating ? RATING_LABEL[data.overallRating] || data.overallRating : ''}
                                    </td>
                                </tr>
                                <tr className="bg-slate-50">
                                    <td className="border border-slate-300 px-2 py-1.5 font-medium text-slate-700">Strengths</td>
                                    <td className="border border-slate-300 px-2 py-1.5 data-value text-slate-700">{data.strengths}</td>
                                </tr>
                                <tr>
                                    <td className="border border-slate-300 px-2 py-1.5 font-medium text-slate-700">Areas of Improvement</td>
                                    <td className="border border-slate-300 px-2 py-1.5 data-value text-slate-700">{data.areasOfImprovement}</td>
                                </tr>
                            </tbody>
                        </table>
                    </section>

                    {/* E. TRAINING / DEVELOPMENT NEEDS */}
                    <section className="mb-5">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-2 uppercase tracking-wide">E. Training / Development Needs</h3>
                        <div className="flex flex-wrap gap-x-8 gap-y-1.5 px-1">
                            {TRAINING_NEEDS.map((item) => (
                                <div key={item} className="flex items-center gap-1.5">
                                    <div className={cn("w-3.5 h-3.5 border border-black flex items-center justify-center shrink-0", trainingNeeds.includes(item) && "bg-black")}>
                                        {trainingNeeds.includes(item) && <span className="text-[8px] text-white">✓</span>}
                                    </div>
                                    <span className="text-[9.5px] font-medium">{item}</span>
                                </div>
                            ))}
                            <div className="flex items-center gap-1.5 w-full mt-0.5">
                                <div className={cn("w-3.5 h-3.5 border border-black flex items-center justify-center shrink-0", data.trainingOther && "bg-black")}>
                                    {data.trainingOther && <span className="text-[8px] text-white">✓</span>}
                                </div>
                                <span className="text-[9.5px] font-medium whitespace-nowrap">Other (Specify):</span>
                                <span className="border-b border-black flex-1 px-1 data-value text-[9.5px] min-h-[1rem]">{data.trainingOther}</span>
                            </div>
                        </div>
                    </section>

                    {/* F. MANAGER'S FINAL RECOMMENDATION */}
                    <section className="mb-5">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-2 uppercase tracking-wide">F. Manager's Final Recommendation</h3>
                        <div className="flex flex-wrap gap-x-8 gap-y-1.5 px-1 mb-2">
                            {MANAGER_RECOMMENDATIONS.map((item) => (
                                <div key={item} className="flex items-center gap-1.5">
                                    <div className={cn("w-3.5 h-3.5 border border-black flex items-center justify-center shrink-0", managerRecommendations.includes(item) && "bg-black")}>
                                        {managerRecommendations.includes(item) && <span className="text-[8px] text-white">✓</span>}
                                    </div>
                                    <span className="text-[9.5px] font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-2 px-1">
                            <span className="text-[9.5px] font-bold text-slate-900 whitespace-nowrap">Comments:</span>
                            <div className="flex-1 border-b border-black min-h-[1.1rem] px-1 data-value text-[9.5px]">{data.managerComments}</div>
                        </div>
                    </section>

                    {/* G. EMPLOYEE COMMENTS */}
                    <section className="mb-5">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-1.5 uppercase tracking-wide">G. Employee Comments (Optional)</h3>
                        <div className="px-1">
                            <p className="text-[9.5px] text-slate-700 mb-1">Employee's feedback or clarification (if any):</p>
                            <div className="border-b border-black min-h-[1.1rem] mb-1 data-value text-[9.5px] px-1">{data.employeeComments}</div>
                            <div className="border-b border-black min-h-[1.1rem] mb-1"></div>
                            <div className="border-b border-black min-h-[1.1rem] mb-1"></div>
                            <div className="border-b border-black min-h-[1.1rem]"></div>
                        </div>
                    </section>

                    {/* EMPLOYEE ACKNOWLEDGEMENT */}
                    <section className="mb-5 pt-2 border-t border-slate-300">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-1.5 uppercase tracking-wide">Employee Acknowledgement</h3>
                        <p className="text-[9.5px] italic text-slate-800 mb-5 px-1">
                            I acknowledge that this probation/performance review has been discussed with me and I understand the feedback shared.
                        </p>
                        <div className="grid grid-cols-2 gap-x-12 mb-3 px-1">
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap w-48">Employee Name & Signature:</span>
                                <span className="border-b border-black flex-1 px-2 min-h-[1.2rem]"></span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap">Date:</span>
                                <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.employeeSignatureDate}</span>
                            </div>
                        </div>
                    </section>

                    {/* MANAGER & HR APPROVAL */}
                    <section className="mb-5">
                        <h3 className="text-[12px] font-bold text-[#0d3c68] mb-3 uppercase tracking-wide">Manager & HR Approval</h3>
                        <div className="space-y-5 px-1">
                            <div className="grid grid-cols-2 gap-x-12">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-48">Reporting Manager Name:</span>
                                    <span className="border-b border-black flex-1 px-2 min-h-[1.2rem]"></span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap">Date:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value min-h-[1.2rem]">{data.managerSignatureDate}</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-x-12">
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap w-48">HR Name & Signature:</span>
                                    <span className="border-b border-black flex-1 px-2 min-h-[1.2rem]"></span>
                                </div>
                                <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                    <span className="whitespace-nowrap">Date:</span>
                                    <span className="border-b border-black flex-1 px-2 min-h-[1.2rem]"></span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* NOTE */}
                    <section className="mt-4 pt-3 border-t border-slate-300">
                        <p className="text-[9.5px] font-bold text-slate-900 mb-1">Note</p>
                        <ul className="list-disc pl-4 space-y-0.5">
                            <li className="text-[9px] leading-snug text-slate-700 italic">This evaluation is confidential.</li>
                            <li className="text-[9px] leading-snug text-slate-700 italic">Ratings are based on observed performance and documented records.</li>
                            <li className="text-[9px] leading-snug text-slate-700 italic">This form may be used for appraisal, confirmation, promotion, or disciplinary decisions.</li>
                        </ul>
                    </section>

                </div>
            </div>

            {/* Print Styles */}
            <style>{`
                @media print {
                    @page { size: A4; margin: 8mm; }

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

                    div, section, p, ul, li, tr, td, th {
                        background: transparent !important;
                    }

                    /* Force table header color */
                    thead tr {
                        background-color: #0d3c68 !important;
                    }

                    thead tr th {
                        background-color: #0d3c68 !important;
                        color: white !important;
                    }

                    tr.even\\:bg-slate-50:nth-child(even) {
                        background-color: #f8fafc !important;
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