import { useState } from 'react';
import { Save, RotateCcw, UserCircle2, Briefcase, Calendar, Clock, MapPin, Mail, FileText, ChevronDown, CheckCircle2, Search } from 'lucide-react';
import { FormField, FormInput, FormSelect } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable } from '@/components/common/DataTable';
import { DEPARTMENTS } from '@/utils/constants';
import { showSuccessAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';

export function Step6JoiningConfirmation() {
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        candidateName: '',
        designation: '',
        joiningDate: '',
        reportingTime: '09:30 AM',
        reportingLocation: 'Head Office – Mohan Nagar, Ghaziabad',
        subjectPost: '',
        department: '',
    });

    const handleReset = () => {
        setFormData({
            candidateName: '',
            designation: '',
            joiningDate: '',
            reportingTime: '09:30 AM',
            reportingLocation: 'Head Office – Mohan Nagar, Ghaziabad',
            subjectPost: '',
            department: '',
        });
    };

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        showSuccessAlert('Joining confirmation details saved successfully!');
        setShowForm(false);
    };

    return (
        <div className="page-container bg-slate-50/30 min-h-screen pb-12">
            <PageHeader title="Joining Confirmation" />

            <PrintHeader
                title="JOINING CONFIRMATION MAIL"
                subtitle="(HR Operations Segment)"
            />

            <div className="max-w-5xl mx-auto space-y-6">
                {/* TOOLBAR */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200 no-print">
                    <div>
                        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <Mail className="h-5 w-5 text-[#0d3c68]" />
                            Official Joining Confirmation
                        </h2>
                        <p className="text-xs text-slate-500 font-medium tracking-wide uppercase mt-0.5">Step 6: Email Generation & Record</p>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <button
                            onClick={() => setShowForm(!showForm)}
                            className={cn(
                                "flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-all shadow-sm",
                                showForm
                                    ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    : "bg-[#0d3c68] text-white hover:bg-[#0a2e50] shadow-[#0d3c68]/20 shadow-lg"
                            )}
                        >
                            {showForm ? <RotateCcw className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
                            {showForm ? 'Cancel/Reset' : 'Draft New Confirmation'}
                        </button>
                        {!showForm && <PrintButton />}
                    </div>
                </div>

                {showForm ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 no-print animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* FORM SIDE */}
                        <div className="lg:col-span-4 space-y-6">
                            <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 space-y-6 sticky top-24">
                                <div className="space-y-1 border-b border-slate-100 pb-4">
                                    <h3 className="text-sm font-bold text-[#0d3c68] uppercase tracking-wider flex items-center gap-2">
                                        <FileText className="h-4 w-4" /> Email Details
                                    </h3>
                                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tight">Fill the placeholders below</p>
                                </div>

                                <div className="space-y-4">
                                    <FormField label="Candidate Name">
                                        <div className="relative">
                                            <UserCircle2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                            <FormInput
                                                placeholder="Enter full name"
                                                value={formData.candidateName}
                                                onChange={(e) => handleChange('candidateName', e.target.value)}
                                                className="pl-10 border-slate-200 focus:border-[#0d3c68]"
                                            />
                                        </div>
                                    </FormField>

                                    <FormField label="Position/Designation">
                                        <div className="relative">
                                            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                            <FormInput
                                                placeholder="e.g. Web Developer"
                                                value={formData.designation}
                                                onChange={(e) => handleChange('designation', e.target.value)}
                                                className="pl-10 border-slate-200 focus:border-[#0d3c68]"
                                            />
                                        </div>
                                    </FormField>

                                    <FormField label="Joining Date">
                                        <div className="relative">
                                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                            <FormInput
                                                type="date"
                                                value={formData.joiningDate}
                                                onChange={(e) => handleChange('joiningDate', e.target.value)}
                                                className="pl-10 border-slate-200 focus:border-[#0d3c68]"
                                            />
                                        </div>
                                    </FormField>

                                    <FormField label="Reporting Time">
                                        <div className="relative">
                                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                            <FormInput
                                                placeholder="e.g. 09:30 AM"
                                                value={formData.reportingTime}
                                                onChange={(e) => handleChange('reportingTime', e.target.value)}
                                                className="pl-10 border-slate-200 focus:border-[#0d3c68]"
                                            />
                                        </div>
                                    </FormField>

                                    <FormField label="Reporting Location">
                                        <div className="relative">
                                            <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                            <textarea
                                                rows={2}
                                                className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-md focus:ring-1 focus:ring-[#0d3c68] focus:border-transparent outline-none transition-all resize-none"
                                                placeholder="Enter location"
                                                value={formData.reportingLocation}
                                                onChange={(e) => handleChange('reportingLocation', e.target.value)}
                                            />
                                        </div>
                                    </FormField>
                                </div>

                                <div className="pt-4 flex flex-col gap-2">
                                    <button
                                        onClick={handleSave}
                                        className="w-full flex items-center justify-center gap-2 bg-[#0d3c68] text-white py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-[#0a2e50] transition-colors"
                                    >
                                        <Save className="h-4 w-4" /> Save Confirmation
                                    </button>
                                    <button
                                        onClick={handleReset}
                                        className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-600 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-slate-200 transition-colors"
                                    >
                                        <RotateCcw className="h-4 w-4" /> Reset Form
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* PREVIEW SIDE */}
                        <div className="lg:col-span-8">
                            <div className="bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden flex flex-col min-h-[800px]">
                                {/* Email Header UI */}
                                <div className="bg-slate-50 border-b border-slate-200 p-6 space-y-3">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest w-16">Subject:</span>
                                        <div className="flex-1 bg-white border border-slate-200 px-3 py-1.5 rounded text-[13px] font-medium text-slate-700">
                                            Official Joining Confirmation – {formData.candidateName || '__________'} – {formData.designation || '__________'}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest w-16">From:</span>
                                        <div className="flex-1 text-[13px] font-medium text-slate-600 italic">
                                            HR Department &lt;hr@designhouseindia.com&gt;
                                        </div>
                                    </div>
                                </div>

                                {/* Email Content Body */}
                                <div className="p-12 font-serif text-slate-800 space-y-8 leading-relaxed">
                                    <div className="space-y-1">
                                        <h1 className="text-2xl font-bold text-[#0d3c68] border-b-2 border-[#0d3c68] pb-2 inline-block uppercase tracking-tight">Joining Confirmation Mail</h1>
                                    </div>

                                    <div className="space-y-6 text-[15px]">
                                        <p className="font-bold">Dear <span className="border-b-2 border-slate-200 px-2 min-w-[150px] inline-block text-center">{formData.candidateName || '____________________'}</span>,</p>

                                        <p>
                                            This email serves as the <span className="font-bold">formal and legal confirmation</span> of your joining at <span className="text-[#0d3c68] font-bold">Design House India Pvt. Ltd.</span> for the position of <span className="font-bold border-b border-slate-300 px-1">{formData.designation || '____________________'}</span>, as per the terms outlined in your Letter of Intent (LOI) and subsequent discussions.
                                        </p>

                                        <div className="bg-slate-50 p-6 border-l-4 border-[#0d3c68] space-y-4">
                                            <p className="font-bold uppercase text-[13px] tracking-wider text-slate-700">You are required to report as follows:</p>
                                            <div className="grid grid-cols-1 gap-3 font-medium">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-40 text-slate-500 uppercase text-[11px] font-bold">Joining Date:</span>
                                                    <span className="text-slate-900 border-b border-slate-200 pb-0.5">{formData.joiningDate || '____________________'}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="w-40 text-slate-500 uppercase text-[11px] font-bold">Reporting Time:</span>
                                                    <span className="text-slate-900 border-b border-slate-200 pb-0.5">{formData.reportingTime || '09:30 AM'}</span>
                                                </div>
                                                <div className="flex items-start gap-2">
                                                    <span className="w-40 text-slate-500 uppercase text-[11px] font-bold mt-1">Reporting Location:</span>
                                                    <span className="text-slate-900 border-b border-slate-200 pb-0.5 flex-1">{formData.reportingLocation || 'Head Office – Mohan Nagar, Ghaziabad'}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <p className="font-bold uppercase text-[13px] tracking-wider text-slate-700">Upon reporting, you will be required to:</p>
                                            <ol className="list-decimal pl-6 space-y-3 font-medium text-slate-700">
                                                <li className="pl-2">Complete all HR, onboarding, and compliance formalities.</li>
                                                <li className="pl-2">Sign your <span className="font-bold">Offer Letter and Appointment Letter</span>, along with all statutory and organizational agreements.</li>
                                                <li className="pl-2">Bring all original documents for verification, along with the self-attested photocopies requested in your LOI.</li>
                                            </ol>
                                        </div>

                                        <p className="text-[14px]">
                                            Please ensure that all original documents requested in your LOI are brought on the day of joining. Failure to provide the required documents may delay or affect the <span className="italic">onboarding process</span>.
                                        </p>

                                        <div className="bg-red-50 p-4 border border-red-100 rounded text-red-800 text-[13px] leading-relaxed">
                                            <span className="font-bold">IMPORTANT:</span> Kindly note that <span className="font-bold text-red-700 italic">failure to report on {formData.joiningDate || 'the specified date'} without prior written approval</span> may result in the automatic withdrawal of this offer, at the sole discretion of the management.
                                        </div>

                                        <p className="text-[14px]">
                                            For any clarification regarding your joining process, you may contact the HR Department during working hours.
                                        </p>

                                        <p>
                                            We look forward to welcoming you to <span className="font-bold">Design House India Pvt. Ltd.</span> and to a professional and mutually beneficial association.
                                        </p>
                                    </div>

                                    <div className="pt-12 border-t border-slate-100 italic font-medium">
                                        <p className="text-[#0d3c68] font-bold not-italic mb-1">Warm Regards,</p>
                                        <p>HR Department</p>
                                        <p>Design House India. Ltd.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="section-card no-print">
                        <div className="section-header">
                            <h2 className="section-title">Joining Confirmation Records</h2>
                        </div>
                        <div className="toolbar border-t-0">
                            <div className="search-input flex-1 max-w-sm">
                                <Search className="h-4 w-4" />
                                <input type="text" placeholder="Search records..." />
                            </div>
                        </div>
                        <DataTable
                            columns={[
                                {
                                    key: 'sno',
                                    label: 'S.No',
                                    width: '60px',
                                    align: 'center',
                                    render: (_: any, __: any, index: number) => (
                                        <span className="text-slate-500 font-medium">{index + 1}</span>
                                    )
                                },
                                { key: 'candidateName', label: 'Candidate Name', width: '200px' },
                                { key: 'designation', label: 'Position', width: '180px' },
                                { key: 'department', label: 'Department', width: '150px' },
                                { key: 'joiningDate', label: 'Joining Date', width: '120px' },
                                {
                                    key: 'status',
                                    label: 'Status',
                                    width: '100px',
                                    align: 'center',
                                    render: (val: any) => (
                                        <div className="relative inline-block">
                                            <select
                                                defaultValue={val || 'active'}
                                                className={cn(
                                                    "appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                                                    (val || 'active') === 'active'
                                                        ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                                                        : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                                                )}
                                            >
                                                <option value="active">Active</option>
                                                <option value="inactive">Inactive</option>
                                            </select>
                                            <ChevronDown
                                                size={10}
                                                className={cn(
                                                    "absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none",
                                                    (val || 'active') === 'active' ? "text-green-700" : "text-red-700"
                                                )}
                                            />
                                        </div>
                                    ),
                                },
                                {
                                    key: 'createdBy',
                                    label: 'Created By',
                                    width: '120px',
                                    render: (val: any) => (
                                        <span className="text-red-600 font-bold text-[10px] uppercase truncate block">{val || 'Admin'}</span>
                                    )
                                },
                                {
                                    key: 'updatedAt',
                                    label: 'Last Update',
                                    width: '160px',
                                    render: (val: any) => (
                                        <span className="text-slate-500 font-medium text-[10px]">
                                            {val ? new Date(val).toLocaleString('en-GB', {
                                                day: '2-digit',
                                                month: '2-digit',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                                hour12: true
                                            }).replace(',', '') : 'N/A'}
                                        </span>
                                    )
                                },
                            ]}
                            data={[
                                { id: '1', candidateName: 'Sumit Sharma', designation: 'Web Developer', joiningDate: '07 Oct 2025', createdAt: '05 Feb 2024' },
                                { id: '2', candidateName: 'Priya Verma', designation: 'UI/UX Designer', joiningDate: '10 Oct 2025', createdAt: '05 Feb 2024' },
                            ]}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
