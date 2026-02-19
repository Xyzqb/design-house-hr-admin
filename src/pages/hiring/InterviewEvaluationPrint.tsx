import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';
import { interviewApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';

const COMPETENCIES = [
    { id: 1, name: 'Communication Excellence', measure: 'Clarity, articulation, confidence' },
    { id: 2, name: 'Role Knowledge', measure: 'Technical know-how, depth of understanding' },
    { id: 3, name: 'Work Experience Relevance', measure: 'Past roles matching our needs' },
    { id: 4, name: 'Problem Solving Ability', measure: 'Logic, structure, creativity' },
    { id: 5, name: 'Ownership & Attitude', measure: 'Responsibility, mindset, positivity' },
    { id: 6, name: 'Trainability & Learning Curve', measure: 'Ability to adapt fast' },
    { id: 7, name: 'Team Fit & Collaboration', measure: 'Team behaviour, compatibility' },
    { id: 8, name: 'Leadership Potential', measure: 'Decision-making, influence' },
    { id: 9, name: 'Cultural & Value Alignment', measure: 'Alignment with Namo Gange ethos' },
    { id: 10, name: 'Overall Smart Impression', measure: 'Overall professional fit' },
];

export default function InterviewEvaluationPrint() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) fetchDetail(id);
    }, [id]);

    const fetchDetail = async (evId: string) => {
        try {
            const res = await interviewApi.getById(evId);
            setData(res);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to load evaluation details');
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
                <p className="text-slate-500 font-medium">Loading evaluation sheet...</p>
            </div>
        );
    }

    if (!data) return <div>Data not found</div>;

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header - Hidden on print */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins">INTERVIEW EVALUATION</h1>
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
                    PRINT EVALUATION
                </button>
            </div>

            {/* Printable Sheet with Print Border */}
            <div className="max-w-[900px] mx-auto bg-white shadow-lg print:shadow-none p-4 print:p-0 min-h-[1050px] print:border-[5mm] print:border-white print:border-solid">
                <div className="print:p-[7mm] print:border-2 print:border-transparent">
                    {/* Header Image */}
                    <div className="mb-2">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain" />
                    </div>

                    {/* Title */}
                    <div className="border-b-2 border-slate-900 pb-1 mb-4 flex justify-between items-end">
                        <h1 className="text-xl font-bold text-[#ed7d31] tracking-wider uppercase">INTERVIEW EVALUATION SHEET</h1>
                        <span className="text-[10px] font-bold text-slate-600">(Filled by Recruitment Division)</span>
                    </div>

                    {/* Introduction */}
                    <section className="mb-3">
                        <h3 className="text-[13px] font-black text-slate-900 mb-0.5 uppercase tracking-wide">INTRODUCTION</h3>
                        <p className="text-[12px] leading-relaxed text-slate-800">
                            This Smart Interview Evaluation Sheet is designed to help our Hiring Team conduct structured, fair, and insightful candidate assessments. The form focuses on evaluating not just skills and experience, but also mindset, behaviour, cultural fit, and long-term alignment with the mission of Design House India Pvt. Ltd.
                            Our goal is to make hiring decisions that are data-driven, unbiased, and future-ready.
                        </p>
                    </section>

                    <div className="border-t border-slate-200 my-2"></div>

                    {/* Instructions */}
                    <section className="mb-3">
                        <h3 className="text-[13px] font-black text-slate-900 mb-0.5 uppercase tracking-wide text-center">EVALUATION INSTRUCTIONS (Smart Rules)</h3>
                        <ul className="list-disc ml-5 text-[11px] space-y-0.5 text-slate-800 font-medium">
                            <li>Rate each competency on a 5-point scale using measurable observations.</li>
                            <li>Avoid giving the same rating across all criteria (no blanket 5/5 or 3/5).</li>
                            <li>Focus on examples candidate provided, not assumptions.</li>
                            <li>Mark comments clearly and briefly.</li>
                            <li>Submit the sheet to HR within 2 hours of interview completion.</li>
                        </ul>
                    </section>

                    <div className="border-t border-slate-200 my-2"></div>

                    {/* Smart Rating Scale Table */}
                    <section className="mb-5">
                        <h3 className="text-[13px] font-black text-slate-900 mb-2 uppercase tracking-wide text-center">SMART RATING SCALE</h3>
                        <table className="w-full border-collapse border border-slate-900">
                            <thead>
                                <tr className="bg-slate-50">
                                    <th className="border border-slate-900 p-1.5 text-[11px] font-black uppercase text-center w-20">Rating</th>
                                    <th className="border border-slate-900 p-1.5 text-[11px] font-black uppercase text-center w-32">Meaning</th>
                                    <th className="border border-slate-900 p-1.5 text-[11px] font-black uppercase text-center">Smart Interpretation</th>
                                </tr>
                            </thead>
                            <tbody className="text-[10px] text-slate-900 font-medium">
                                <tr>
                                    <td className="border border-slate-900 p-1 text-center font-bold">1</td>
                                    <td className="border border-slate-900 p-1 text-center">Poor</td>
                                    <td className="border border-slate-900 p-1">Serious mismatch, not workable</td>
                                </tr>
                                <tr>
                                    <td className="border border-slate-900 p-1 text-center font-bold">2</td>
                                    <td className="border border-slate-900 p-1 text-center">Below Average</td>
                                    <td className="border border-slate-900 p-1">Skills/attitude gaps need major training</td>
                                </tr>
                                <tr>
                                    <td className="border border-slate-900 p-1 text-center font-bold">3</td>
                                    <td className="border border-slate-900 p-1 text-center">Average</td>
                                    <td className="border border-slate-900 p-1">Acceptable, may need development</td>
                                </tr>
                                <tr>
                                    <td className="border border-slate-900 p-1 text-center font-bold">4</td>
                                    <td className="border border-slate-900 p-1 text-center">Good</td>
                                    <td className="border border-slate-900 p-1">Strong fit, ready for role with minor guidance</td>
                                </tr>
                                <tr>
                                    <td className="border border-slate-900 p-1 text-center font-bold">5</td>
                                    <td className="border border-slate-900 p-1 text-center">Excellent</td>
                                    <td className="border border-slate-900 p-1">Perfect match, brings extra value</td>
                                </tr>
                            </tbody>
                        </table>
                    </section>

                    {/* Candidate Information */}
                    <section className="mb-5">
                        <h3 className="text-[13px] font-black text-slate-900 mb-2 uppercase tracking-wide">CANDIDATE INFORMATION</h3>
                        <div className="grid grid-cols-2 gap-y-2 gap-x-10 px-1">
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap">1. Candidate Name:</span>
                                <span className="border-b border-black flex-1 px-2 data-value">{data.candidateName}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap">5. Email ID:</span>
                                <span className="border-b border-black flex-1 px-2 data-value italic">{data.emailId}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap">2. Department:</span>
                                <span className="border-b border-black flex-1 px-2 data-value">{data.department}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap">6. Interview Date:</span>
                                <span className="border-b border-black flex-1 px-2 data-value">{new Date(data.interviewDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap">3. Position:</span>
                                <span className="border-b border-black flex-1 px-2 data-value">{data.position}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap">7. Interview Mode:</span>
                                <div className="flex gap-4 items-center flex-1 pb-0.5 px-2">
                                    <div className="flex items-center gap-1">
                                        <div className={`w-3 h-3 border border-black flex items-center justify-center ${data.interviewMode === 'In-Office' ? 'bg-black' : ''}`}>
                                            {data.interviewMode === 'In-Office' && <span className="text-[8px] text-white">✓</span>}
                                        </div>
                                        <span className="text-[11px] font-medium">In-Office</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <div className={`w-3 h-3 border border-black flex items-center justify-center ${data.interviewMode === 'Online' ? 'bg-black' : ''}`}>
                                            {data.interviewMode === 'Online' && <span className="text-[8px] text-white">✓</span>}
                                        </div>
                                        <span className="text-[11px] font-medium">Online</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap">4. Contact No.:</span>
                                <span className="border-b border-black flex-1 px-2 data-value">{data.contactNo}</span>
                            </div>
                            <div className="flex items-end gap-2 text-[11px] font-bold text-slate-900">
                                <span className="whitespace-nowrap">8. Interviewer Name:</span>
                                <span className="border-b border-black flex-1 px-2 data-value">{data.interviewerName}</span>
                            </div>
                        </div>
                    </section>

                    <div className="border-t border-slate-900 my-3"></div>

                    {/* Competency Assessment Table - Part 1 */}
                    <section className="mb-5">
                        <h3 className="text-[13px] font-black text-slate-900 mb-0.5 uppercase tracking-wide text-center">SMART COMPETENCY ASSESSMENT</h3>
                        <p className="text-[10px] italic text-slate-600 mb-2 text-center">Each competency measures a real workplace behaviour.</p>
                        <table className="w-full border-collapse border border-slate-900">
                            <thead>
                                <tr className="bg-slate-50">
                                    <th className="border border-slate-900 p-1.5 text-[10px] font-bold uppercase text-center w-12">Sr. No.</th>
                                    <th className="border border-slate-900 p-1.5 text-[10px] font-bold uppercase text-left w-2/5">Competency</th>
                                    <th className="border border-slate-900 p-1.5 text-[10px] font-bold uppercase text-left">What It Measures</th>
                                    <th className="border border-slate-900 p-1.5 text-[10px] font-bold uppercase text-center w-24">Rating (1–5)</th>
                                </tr>
                            </thead>
                            <tbody className="text-[10px] text-slate-900 font-medium">
                                {COMPETENCIES.slice(0, 4).map((comp) => (
                                    <tr key={comp.id}>
                                        <td className="border border-slate-900 p-1.5 text-center font-bold">{comp.id}</td>
                                        <td className="border border-slate-900 p-1.5">{comp.name}</td>
                                        <td className="border border-slate-900 p-1.5 italic font-medium">{comp.measure}</td>
                                        <td className="border border-slate-900 p-1.5 text-center font-bold text-[12px]">{data.ratings[comp.id.toString()] || '-'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>

                    {/* Page Break for Print */}
                    <div className="print-page-break"></div>

                    {/* Competency Assessment Table - Part 2 */}
                    <section className="mb-5">
                        <table className="w-full border-collapse border border-slate-900">
                            <thead>
                                <tr className="bg-slate-50">
                                    <th className="border border-slate-900 p-1.5 text-[10px] font-bold uppercase text-center w-12">Sr. No.</th>
                                    <th className="border border-slate-900 p-1.5 text-[10px] font-bold uppercase text-left w-2/5">Competency</th>
                                    <th className="border border-slate-900 p-1.5 text-[10px] font-bold uppercase text-left">What It Measures</th>
                                    <th className="border border-slate-900 p-1.5 text-[10px] font-bold uppercase text-center w-24">Rating (1–5)</th>
                                </tr>
                            </thead>
                            <tbody className="text-[10px] text-slate-900 font-medium">
                                {COMPETENCIES.slice(4).map((comp) => (
                                    <tr key={comp.id}>
                                        <td className="border border-slate-900 p-1.5 text-center font-bold">{comp.id}</td>
                                        <td className="border border-slate-900 p-1.5">{comp.name}</td>
                                        <td className="border border-slate-900 p-1.5 italic font-medium">{comp.measure}</td>
                                        <td className="border border-slate-900 p-1.5 text-center font-bold text-[12px]">{data.ratings[comp.id.toString()] || '-'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>

                    {/* Summary Insights */}
                    <section className="mb-5 space-y-3">
                        <h3 className="text-[13px] font-black text-slate-900 mb-0.5 uppercase tracking-wide">SMART SUMMARY INSIGHTS</h3>
                        <div className="space-y-3 px-1">
                            <div className="relative">
                                <p className="text-[11px] font-bold mb-0.5">Top Strengths (Smart Points):</p>
                                <p className="text-[11px] min-h-[30px] border-b border-black italic leading-none data-value w-full">{data.topStrengths || ''}</p>
                            </div>
                            <div className="relative">
                                <p className="text-[11px] font-bold mb-0.5">Improvement Areas (Action Points):</p>
                                <p className="text-[11px] min-h-[30px] border-b border-black italic leading-none data-value w-full">{data.improvementAreas || ''}</p>
                            </div>
                        </div>
                    </section>

                    <div className="border-t border-slate-900 my-3"></div>

                    {/* Decision Matrix */}
                    <section className="mb-5">
                        <h3 className="text-[13px] font-black text-slate-900 mb-2 uppercase tracking-wide">SMART DECISION MATRIX <span className="text-[10px] lowercase font-medium italic">(Choose the most appropriate)</span></h3>
                        <div className="space-y-3 px-1">
                            <p className="text-[11px] font-black">Recommendation:</p>
                            <div className="grid grid-cols-2 gap-y-2">
                                {[
                                    { val: 'Strongly Recommend', label: 'Strongly Recommend – Excellent-Hire immediately' },
                                    { val: 'Recommend', label: 'Recommend – Good fit, can proceed' },
                                    { val: 'On Hold', label: 'On Hold – Acceptable, compare with more profiles' },
                                    { val: 'Not Recommended', label: 'Not Recommended – Not fit for this position' }
                                ].map((opt) => (
                                    <div key={opt.val} className="flex items-center gap-1.5">
                                        <div className={`w-3 h-3 border border-black flex items-center justify-center ${data.recommendation === opt.val ? 'bg-black' : ''}`}>
                                            {data.recommendation === opt.val && <span className="text-[9px] text-white">✓</span>}
                                        </div>
                                        <span className="text-[10px] font-bold">{opt.label}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-2 flex gap-10">
                                <div className="flex items-end gap-2 flex-1">
                                    <span className="text-[11px] font-bold whitespace-nowrap">Proposed Salary Range:</span>
                                    <span className="border-b border-black flex-1 px-2 data-value">{data.salaryRangeFrom} to {data.salaryRangeTo}</span>
                                </div>
                                <div className="flex items-end gap-2 flex-1">
                                    <span className="text-[11px] font-bold whitespace-nowrap">Earliest Joining (Expected):</span>
                                    <span className="border-b border-black flex-1 px-2 data-value">{data.earliestJoining ? new Date(data.earliestJoining).toLocaleDateString() : 'N/A'}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="border-t border-slate-900 my-3"></div>

                    {/* Interviewer Declaration */}
                    <section className="mb-5">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-[13px] font-black text-slate-900 uppercase tracking-wide">INTERVIEWER DECLARATION</h3>
                            <div className="flex gap-4">
                                {['Selected', 'Rejected', 'Hold'].map((s) => (
                                    <div key={s} className="flex items-center gap-1.5">
                                        <div className={`w-3 h-3 border border-black flex items-center justify-center ${data.interviewerStatus === s ? 'bg-black' : ''}`}>
                                            {data.interviewerStatus === s && <span className="text-[8px] text-white">✓</span>}
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-tighter">{s}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <p className="text-[10px] italic font-medium mb-6">I confirm that this evaluation represents an unbiased and accurate assessment of the candidate.</p>
                        <div className="flex justify-between items-end gap-12">
                            <div className="flex items-end gap-2 flex-1">
                                <span className="text-[11px] font-bold whitespace-nowrap">Interviewer Name:</span>
                                <span className="border-b border-black flex-1 px-2 font-medium data-value">{data.interviewerName}</span>
                            </div>
                            <div className="flex items-end gap-2 flex-1">
                                <span className="text-[11px] font-bold whitespace-nowrap">Signature with Date:</span>
                                <span className="border-b border-black flex-1 px-2 data-value italic">{data.interviewerSignatureDate ? new Date(data.interviewerSignatureDate).toLocaleDateString() : ''}</span>
                            </div>
                        </div>
                    </section>

                    <div className="border-t border-slate-200 my-3 border-dashed"></div>

                    {/* HR Final Review */}
                    <section className="mb-5">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-[13px] font-black text-slate-900 uppercase tracking-wide">HR FINAL REVIEW <span className="text-[9px] lowercase font-medium">(Internal Only)</span></h3>
                            <div className="flex gap-4">
                                {['Selected', 'Rejected', 'Hold'].map((s) => (
                                    <div key={s} className="flex items-center gap-1.5">
                                        <div className={`w-3 h-3 border border-black flex items-center justify-center ${data.hrReviewStatus === s ? 'bg-black' : ''}`}>
                                            {data.hrReviewStatus === s && <span className="text-[8px] text-white">✓</span>}
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-tighter">{s}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mb-6 flex items-start gap-2">
                            <span className="text-[11px] font-bold whitespace-nowrap">HR Remarks:</span>
                            <p className="border-b border-black flex-1 min-h-[30px] px-2 italic text-slate-700 leading-none data-value">{data.hrRemarks || ''}</p>
                        </div>
                        <div className="flex justify-between items-end gap-12">
                            <div className="flex items-end gap-2 flex-1">
                                <span className="text-[11px] font-bold whitespace-nowrap">HR Name:</span>
                                <span className="border-b border-black flex-1 px-2 data-value">{data.hrName}</span>
                            </div>
                            <div className="flex items-end gap-2 flex-1">
                                <span className="text-[11px] font-bold whitespace-nowrap">Signature with Date:</span>
                                <span className="border-b border-black flex-1 px-2 data-value italic">{data.hrSignatureDate ? new Date(data.hrSignatureDate).toLocaleDateString() : ''}</span>
                            </div>
                        </div>
                    </section>

                    <div className="border-t border-slate-200 my-3 border-dashed"></div>

                    {/* Final Decision HOD */}
                    <section className="mb-5">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-[13px] font-black text-slate-900 uppercase tracking-wide">Final Decision HOD:</h3>
                            <div className="flex gap-4">
                                {['Selected', 'Rejected', 'Hold'].map((s) => (
                                    <div key={s} className="flex items-center gap-1.5">
                                        <div className={`w-3 h-3 border border-black flex items-center justify-center ${data.hodFinalStatus === s ? 'bg-black' : ''}`}>
                                            {data.hodFinalStatus === s && <span className="text-[8px] text-white">✓</span>}
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-tighter">{s}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mb-6 flex items-start gap-2">
                            <span className="text-[11px] font-bold whitespace-nowrap">Reviewed By (HOD):</span>
                            <p className="border-b border-black flex-1 min-h-[25px] px-2 italic text-slate-700 leading-none data-value">{data.reviewedByHOD || ''}</p>
                        </div>
                        <div className="flex justify-between items-end gap-12">
                            <div className="flex items-end gap-2 flex-1">
                                <span className="text-[11px] font-bold whitespace-nowrap">HOD Name:</span>
                                <span className="border-b border-black flex-1 px-2 data-value">{data.hodName}</span>
                            </div>
                            <div className="flex items-end gap-2 flex-1">
                                <span className="text-[11px] font-bold whitespace-nowrap">Signature with Date:</span>
                                <span className="border-b border-black flex-1 px-2 data-value italic">{data.hodSignatureDate ? new Date(data.hodSignatureDate).toLocaleDateString() : ''}</span>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* Print Styles */}
            <style>{`
        @media print {
          @page {
            size: A4;
            margin: 5mm !important;
          }
          * { 
            box-sizing: border-box !important; 
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          html, body, #root, .page-container, main, .min-h-screen {
            background: white !important;
            background-color: white !important;
            overflow: visible !important;
            height: auto !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .no-print { display: none !important; }
          .max-w-[900px] { 
            width: 100% !important; 
            max-width: 100% !important; 
            margin: 0 auto !important;
            padding: 0 !important;
            box-shadow: none !important;
            background: white !important;
            overflow: visible !important;
            display: block !important;
          }
          .max-w-[900px] > * {
            margin-left: 0 !important;
            margin-right: 0 !important;
          }
          .print-page-break {
            page-break-after: always;
            height: 0;
            display: block;
          }
          section { 
            page-break-inside: avoid; 
            margin-top: 6mm !important; 
            padding-top: 0 !important;
          }
          section:first-of-type {
            margin-top: 0 !important;
          }
          
          /* Lighter text for print to avoid excessive bold look */
          .font-black { font-weight: 700 !important; }
          .font-bold { font-weight: 600 !important; }

          /* Professional font and alignment for filled data */
          .data-value {
            font-family: 'Calibri', 'Inter', 'Segoe UI', Arial, sans-serif !important;
            font-weight: 500 !important;
            padding-bottom: 4px !important;
            display: inline-flex !important;
            align-items: flex-end !important;
            line-height: 1 !important;
            margin-bottom: 0 !important;
          }
          
          /* Hide scrollbars during print */
          * { -ms-overflow-style: none !important; scrollbar-width: none !important; }
          *::-webkit-scrollbar { display: none !important; }
          body, .page-container, #root { overflow: visible !important; }

          .border-t { border-top-color: #000 !important; }
          .border-b { border-bottom-color: #000 !important; }
          table { border-color: #000 !important; }
          th, td { border-color: #000 !important; }
        }
      `}</style>
        </div>
    );
}
