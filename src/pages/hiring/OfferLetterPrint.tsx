import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { offerLetterApi } from '@/lib/api';
import { showErrorAlert } from '@/utils/alerts';
import { Printer, ArrowLeft, Loader2 } from 'lucide-react';

export default function OfferLetterPrint() {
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
            const record = await offerLetterApi.getById(id!);
            setData(record);
        } catch (error: any) {
            showErrorAlert('Error', 'Failed to fetch Offer Letter details');
            navigate('/hiring/step-13');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-[#0d3c68]" />
                <p className="text-slate-500 font-medium">Loading Offer Letter Preview...</p>
            </div>
        );
    }

    if (!data) return <div className="p-10 text-center text-red-500 font-bold">Data not found</div>;

    const formattedDate = data.date ? new Date(data.date).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }) : '___________________';

    const joiningDateStr = data.joiningDate ? new Date(data.joiningDate).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    }) : '___________________';

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="page-container bg-slate-50/50 min-h-screen print:bg-white print:py-0 print:px-0">
            {/* Screen Header - Hidden on print */}
            <div className="no-print border-b-2 border-[#0d3c68] pb-1 mb-2 pt-2">
                <h1 className="text-xl font-bold text-[#0d3c68] uppercase tracking-tight font-poppins">OFFER LETTER</h1>
            </div>

            {/* Controls - Hidden on print */}
            <div className="flex items-center justify-between no-print mb-4">
                <button
                    onClick={() => navigate('/hiring/step-13')}
                    className="flex items-center gap-2 text-slate-600 hover:text-[#0d3c68] font-bold text-[10px] transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    BACK TO LIST
                </button>
                <div className="flex gap-4">
                    <button
                        onClick={handlePrint}
                        className="flex items-center gap-2 bg-[#0d3c68] text-white px-5 py-1.5 rounded-[2px] shadow-sm hover:bg-[#0a2e50] font-bold text-[10px] transition-all"
                    >
                        <Printer className="h-4 w-4" />
                        PRINT OFFER LETTER
                    </button>
                </div>
            </div>

            {/* Printable Sheet */}
            <div className="max-w-[900px] mx-auto bg-white shadow-lg print:shadow-none p-4 print:p-0 min-h-[1050px] print:border-[5mm] print:border-white print:border-solid">
                <div className="print:p-[7mm] print:border-2 print:border-transparent">

                    {/* Header Image */}
                    <div className="mb-2">
                        <img src="/header.jpg" alt="Company Header" className="w-full h-auto object-contain" />
                    </div>

                    {/* Title */}
                    <div className="border-b-2 border-slate-900 pb-1 mb-6">
                        <h2 className="text-xl font-bold text-[#ed7d31] tracking-wider uppercase">OFFER LETTER</h2>
                    </div>

                    {/* Content Section */}
                    <div className="space-y-4 text-[13px] leading-relaxed text-justify px-2 font-medium text-slate-900">
                        <div className="flex justify-between items-start mb-6">
                            <div className="space-y-1">
                                <p className="font-bold uppercase tracking-tight">To,</p>
                                <div className="data-value min-w-[250px] font-bold pb-0.5">{data.candidateName}</div>
                                <div className="data-value min-w-[300px] pb-0.5 mt-1 block h-auto">{data.address}</div>
                            </div>
                            <div className="flex items-center gap-2 mt-4">
                                <span className="font-bold">Date:</span>
                                <span className="px-4 data-value min-w-[150px] text-center">{formattedDate}</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <p className="font-bold text-[14px]">Subject: Offer of Employment</p>

                            <p>
                                Dear <span className="font-bold px-2">{data.candidateName}</span>,
                            </p>

                            <p>
                                We are pleased to extend this formal Offer of Employment for the position of <span className="font-bold px-2">{data.designation}</span> at <span className="font-bold uppercase tracking-tight">Design House India Pvt. Ltd.</span> Your selection is based on your qualifications, prior experience, and the positive outcome of your interview. We believe your capabilities align well with our organisational objectives, and we look forward to integrating you into our team.
                            </p>

                            <p>
                                You will be appointed as <span className="font-bold">{data.designation}</span> and will report to the designated Reporting Manager at our <span className="font-bold">{data.location}</span>. Your <span className="font-bold">Monthly Cost-to-Company (CTC) will be ₹{data.monthlyCTC}</span>, amounting to an <span className="font-bold">Annual CTC of ₹{data.annualCTC}</span>, the detailed breakup of which will be provided in your Salary Annexure. Your regular work schedule will be <span className="font-bold">{data.workScheduleDays}, from {data.workScheduleTime}</span>, with the understanding that additional working hours may be required depending on operational requirements.
                            </p>

                            <p>
                                Your joining date has been scheduled for <span className="font-bold">{joiningDateStr}</span>, and you are required to report at <span className="font-bold">{data.joiningTime}</span> at the {data.location}. In case you are unable to join on the scheduled date, you must inform the HR Department in writing at the earliest, so appropriate instructions may be issued.
                            </p>

                            <p>
                                Your employment shall begin with a <span className="font-bold">probation period of {data.probationPeriod}</span>. During this period, your performance, conduct, and adherence to company standards will be assessed. Confirmation of employment will be subject to successful completion of probation and approval from the management.
                            </p>

                            <p>
                                By accepting this offer, you confirm that you are not bound by any contractual, legal, or professional restrictions from any previous employer that may hinder your joining or continuation of employment. You also confirm that all information and documents provided during the recruitment process are true, complete, and accurate, and that you will not carry, use, or disclose any proprietary or confidential information belonging to any previous employer.
                            </p>

                            <p>
                                This offer shall remain valid for <span className="font-bold">seven (7) days</span> from the date of issuance. If you wish to accept the position, please confirm your acceptance by email within this period. Failure to do so may lead to automatic withdrawal of the offer without any further obligation on the part of the Company.
                            </p>

                            <p>
                                To confirm your acceptance, you may reply to this email with the following statement:<br />
                                <span className="font-bold">"I hereby accept the Offer Letter issued by Design House India Pvt. Ltd. and agree to join on the scheduled date under the stated terms and conditions."</span>
                            </p>

                            <p>
                                We look forward to welcoming you to the Design House India team and trust that your association with us will be productive, professional, and mutually rewarding.
                            </p>
                        </div>

                        <div className="pt-8 space-y-8">
                            <div>
                                <p className="font-bold text-slate-800">Warm Regards,</p>
                                <div className="mt-6 flex items-end gap-2">
                                    <div className="w-48"></div>
                                    <span className="font-black text-[12px] text-slate-900 uppercase tracking-tighter">I HR Department</span>
                                </div>
                                <p className="font-bold text-slate-900 text-[11px] mt-1">Design House India Pvt. Ltd.</p>
                            </div>

                            <div className="flex justify-between items-end pt-12">
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-[12px]">Accepted By :</span>
                                    <div className="w-48"></div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-[12px]">Date :</span>
                                    <div className="w-32"></div>
                                </div>
                            </div>
                        </div>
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
                        margin: 0 !important;
                        padding: 0 !important;
                        box-shadow: none !important;
                        background: white !important;
                        overflow: visible !important;
                        display: block !important;
                    }
                    .font-black { font-weight: 700 !important; }
                    .font-bold { font-weight: 600 !important; }
                    .data-value {
                        font-family: 'Calibri', 'Inter', 'Segoe UI', Arial, sans-serif !important;
                        font-weight: 500 !important;
                        padding-bottom: 2px !important;
                        display: inline-flex !important;
                        align-items: flex-end !important;
                        line-height: 1 !important;
                        margin-bottom: 0 !important;
                    }
                }
            `}</style>
        </div>
    );
}
