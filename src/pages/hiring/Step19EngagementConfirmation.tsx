import { useState } from 'react';
import { Share2, Save, RotateCcw, Plus, Search, ClipboardList, CheckCircle2, Facebook, Instagram, Linkedin, Twitter, Youtube, CheckSquare } from 'lucide-react';
import { FormField, FormInput } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable } from '@/components/common/DataTable';
import { showSuccessAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';

const BRANDS = [
    "The Yogshala Clinic", "Design House India Pvt. Ltd.", "Namo Gange Wellness", "Arogya Sangoshthi",
    "Acharya Ji Online", "Namo Gange Trust", "Ensis Solution", "Ensis Home Solution",
    "The Grand Master of Yoga", "The Yogshala Jobs", "Namo Gange Farms", "Vaidhyashala",
    "Ayush Mitra", "Health & Wellness Expo", "Vruum India", "Vruum Partner",
    "Vijay Sharma Official", "Organic Expo", "Moksha Voyage", "Moksha Voyage Partners", "Meri Beti Mera Abhiman"
];

const PLATFORMS = ['FB', 'IG', 'LinkedIn', 'X', 'YT'];

export function Step19EngagementConfirmation() {
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        candidateName: '',
        uniqueId: '',
        department: '',
        designation: '',
        joiningDate: '',
        officialMobile: '',
        engagementData: BRANDS.map(brand => ({
            brand,
            platforms: { FB: false, IG: false, LinkedIn: false, X: false, YT: false }
        })),
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }),
    });

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleToggle = (brandIdx: number, platform: string) => {
        const newData = [...formData.engagementData];
        newData[brandIdx].platforms = {
            ...newData[brandIdx].platforms,
            //@ts-ignore
            [platform]: !newData[brandIdx].platforms[platform]
        };
        setFormData(prev => ({ ...prev, engagementData: newData }));
    };

    const handleReset = () => {
        setFormData({
            candidateName: '',
            uniqueId: '',
            department: '',
            designation: '',
            joiningDate: '',
            officialMobile: '',
            engagementData: BRANDS.map(brand => ({
                brand,
                platforms: { FB: false, IG: false, LinkedIn: false, X: false, YT: false }
            })),
            date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }),
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        showSuccessAlert('Engagement Confirmed', 'The social media engagement record has been saved.');
        setShowForm(false);
    };

    return (
        <div className="page-container bg-slate-50/50 min-h-screen pb-10">
            <PageHeader
                title="SM-ENGAGEMENT CONFIRMATION"
                rightElement={
                    <div className="flex items-center gap-2">
                        {!showForm && (
                            <button
                                onClick={() => setShowForm(true)}
                                className="btn btn-sm bg-green-700 text-white hover:bg-green-800 rounded-[2px] font-bold h-8 px-4 flex items-center gap-2 no-print"
                            >
                                <Plus className="h-4 w-4" />
                                <span>NEW ENGAGEMENT FORM</span>
                            </button>
                        )}
                        <PrintButton />
                    </div>
                }
            />

            {!showForm && <PrintHeader title="Step 19 - SM Engagement Confirmation" subtitle="Employee Social Media Engagement Tracking" />}

            {showForm ? (
                /* FORM VIEW (Step 2 Style) */
                <div className="section-card shadow-sm border-slate-200 overflow-hidden no-print">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <Share2 className="h-4 w-4 text-[#0d3c68]" />
                            Engagement Confirmation Form
                        </h2>
                        <button onClick={() => setShowForm(false)} className="text-[11px] font-bold text-red-500 hover:text-red-700 uppercase tracking-tight">
                            Cancel
                        </button>
                    </div>

                    <div className="p-4">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* SECTION 1: EMPLOYEE INFO */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">1</span>
                                    Employee Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <FormField label="Employee Name:" required>
                                        <FormInput value={formData.candidateName} onChange={(e) => handleChange('candidateName', e.target.value)} required />
                                    </FormField>
                                    <FormField label="Unique ID:">
                                        <FormInput value={formData.uniqueId} onChange={(e) => handleChange('uniqueId', e.target.value)} />
                                    </FormField>
                                    <FormField label="Department:">
                                        <FormInput value={formData.department} onChange={(e) => handleChange('department', e.target.value)} />
                                    </FormField>
                                    <FormField label="Designation:">
                                        <FormInput value={formData.designation} onChange={(e) => handleChange('designation', e.target.value)} />
                                    </FormField>
                                    <FormField label="Joining Date:">
                                        <FormInput type="date" value={formData.joiningDate} onChange={(e) => handleChange('joiningDate', e.target.value)} />
                                    </FormField>
                                    <FormField label="Official Mobile No:">
                                        <FormInput value={formData.officialMobile} onChange={(e) => handleChange('officialMobile', e.target.value)} />
                                    </FormField>
                                </div>
                            </div>

                            {/* SECTION 2: VERIFICATION TABLE */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">2</span>
                                    Follow/Subscribe Verification
                                </h3>
                                <div className="border border-slate-200 rounded-sm overflow-hidden bg-white shadow-sm max-h-[500px] overflow-y-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead className="sticky top-0 z-10">
                                            <tr className="bg-slate-50 border-b border-slate-200">
                                                <th className="px-4 py-2.5 text-[10px] font-bold text-[#0d3c68] uppercase border-r border-slate-200 w-12 text-center">S.No.</th>
                                                <th className="px-4 py-2.5 text-[10px] font-bold text-[#0d3c68] uppercase border-r border-slate-200">Brand / Page</th>
                                                {PLATFORMS.map(p => (
                                                    <th key={p} className="px-2 py-2.5 text-[10px] font-bold text-[#0d3c68] uppercase border-r border-slate-200 w-16 text-center">{p}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {formData.engagementData.map((row, idx) => (
                                                <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                                                    <td className="px-4 py-2 border-r border-slate-100 text-[11px] text-center font-medium bg-slate-50/50">{idx + 1}</td>
                                                    <td className="px-4 py-2 border-r border-slate-100 text-[11px] font-bold text-slate-800">{row.brand}</td>
                                                    {PLATFORMS.map(p => (
                                                        <td key={p} className="px-2 py-2 border-r border-slate-100 text-center">
                                                            <input
                                                                type="checkbox"
                                                                //@ts-ignore
                                                                checked={row.platforms[p]}
                                                                onChange={() => handleToggle(idx, p)}
                                                                className="rounded-sm border-slate-300 text-[#0d3c68] focus:ring-[#0d3c68] h-4 w-4"
                                                            />
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* COMMITMENT SECTION */}
                            <div className="bg-slate-50 border border-slate-200 p-4 rounded-sm space-y-4">
                                <h3 className="text-[11px] font-bold text-[#0d3c68] uppercase border-b border-slate-200 pb-1">3. Employee Social Media Engagement Commitment</h3>
                                <ul className="space-y-2">
                                    {[
                                        "I will regularly Like, Comment, and Share all important posts published on the official social media pages of the Company.",
                                        "I will not post any negative or inappropriate comments about the Company on any platform.",
                                        "I will arrange at least 10 nos genuine Google Review for each brand/page listed above.",
                                        "I understand that social media engagement is part of my professional responsibility.",
                                        "Any misuse of social media may result in disciplinary action."
                                    ].map((point, i) => (
                                        <li key={i} className="flex gap-2 text-xs text-slate-600">
                                            <CheckSquare className="h-3.5 w-3.5 text-[#0d3c68] shrink-0 mt-0.5" />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* FORM FOOTER */}
                            <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-50/50 -mx-4 -mb-4 px-5 py-3 border-t border-slate-100 mt-6">
                                <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic max-w-lg">
                                    I confirm that I have fulfilled the required follow/engagement actions as mentioned above.
                                </p>
                                <div className="flex items-center gap-2 mt-2 sm:mt-0">
                                    <button type="button" onClick={handleReset} className="group flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all rounded-[2px]">
                                        <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-45" />
                                        RESET FORM
                                    </button>
                                    <button type="submit" className="flex items-center gap-2 px-8 py-2 text-xs font-bold bg-[#0d3c68] text-white hover:bg-[#0a2e50] shadow-md hover:shadow-lg transition-all rounded-[2px] tracking-wide">
                                        <Save className="h-4 w-4" />
                                        SAVE EVALUATION
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            ) : (
                /* DATA TABLE VIEW */
                <div className="section-card shadow-sm border-slate-200 overflow-hidden no-print">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <ClipboardList className="h-4 w-4 text-[#0d3c68]" />
                            Engagement Records
                        </h2>
                    </div>
                    <div className="p-0">
                        <div className="toolbar px-5 py-3 bg-slate-50/30 flex items-center justify-between border-b border-slate-100">
                            <div className="search-input flex-1 max-w-sm">
                                <Search className="h-4 w-4 text-slate-400" />
                                <input type="text" className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400" placeholder="Search records..." />
                            </div>
                        </div>
                        <DataTable
                            columns={[
                                { key: 'candidateName', label: 'Employee Name', width: '250px' },
                                { key: 'designation', label: 'Designation', width: '200px' },
                                { key: 'joiningDate', label: 'Joining Date', width: '150px' },
                                { key: 'status', label: 'Verification', width: '150px', render: () => <div className="text-green-600 font-bold text-[10px] uppercase flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Fulfilled</div> }
                            ]}
                            data={[{ id: '1', candidateName: 'John Doe', designation: 'Marketing Associate', joiningDate: '15/01/2024' }]}
                            onEdit={() => setShowForm(true)}
                            onDelete={() => { }}
                        />
                    </div>
                </div>
            )}

            {/* PRINT VIEW */}
            <div className="hidden print:block bg-white min-h-[297mm] w-full font-serif text-[10pt] text-black">
                <div className="w-full">
                    <img src="/newheader.png" alt="Company Header" className="w-full h-auto block" />
                </div>

                <div className="px-[12mm] py-4">
                    <div className="flex items-center justify-center mb-4 border-b-2 border-black pb-1 relative">
                        <h1 className="text-[14pt] font-semibold text-[#ed7d31] uppercase tracking-[0.05em] text-center">
                            SM-ENGAGEMENT CONFIRMATION FORM
                        </h1>
                        <span className="absolute right-0 bottom-1 text-[8pt] italic font-medium">Employee Follow / Engagement / Review Responsibility</span>
                    </div>

                    <div className="space-y-6">
                        <section>
                            <h2 className="font-bold text-[11pt] border-b border-black pb-0.5 mb-2 uppercase">1. Employee Information</h2>
                            <div className="grid grid-cols-2 gap-x-12 gap-y-2 ml-4">
                                <div className="flex gap-2"><span className="w-32 font-bold text-[9.5pt]">Employee Name:</span> <div className="flex-1 border-b border-black font-bold uppercase">{formData.candidateName}</div></div>
                                <div className="flex gap-2"><span className="w-32 font-bold text-[9.5pt]">Unique ID:</span> <div className="flex-1 border-b border-black">{formData.uniqueId}</div></div>
                                <div className="flex gap-2"><span className="w-32 font-bold text-[9.5pt]">Department:</span> <div className="flex-1 border-b border-black">{formData.department}</div></div>
                                <div className="flex gap-2"><span className="w-32 font-bold text-[9.5pt]">Designation:</span> <div className="flex-1 border-b border-black">{formData.designation}</div></div>
                                <div className="flex gap-2"><span className="w-32 font-bold text-[9.5pt]">Joining Date:</span> <div className="flex-1 border-b border-black">{formData.joiningDate}</div></div>
                                <div className="flex gap-2"><span className="w-32 font-bold text-[9.5pt]">Official Mobile No:</span> <div className="flex-1 border-b border-black font-bold uppercase text-[9pt]">{formData.officialMobile}</div></div>
                            </div>
                        </section>

                        <section>
                            <h2 className="font-bold text-[11pt] border-b border-black pb-0.5 mb-2 uppercase">1. Follow/Subscribe Verification <span className="text-[9pt] normal-case italic font-normal">(Tick ✓ by Employee and HR)</span></h2>
                            <table className="w-full border-collapse border border-black text-[9pt]">
                                <thead>
                                    <tr className="bg-slate-50">
                                        <th className="border border-black px-2 py-1 w-12 text-center uppercase font-bold">S.No.</th>
                                        <th className="border border-black px-2 py-1 text-left uppercase font-bold">Brand / Page</th>
                                        {PLATFORMS.map(p => (
                                            <th key={p} className="border border-black px-1 py-1 w-12 text-center uppercase font-bold">{p}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {formData.engagementData.map((row, i) => (
                                        <tr key={i} className="h-6">
                                            <td className="border border-black px-2 py-1 text-center font-medium">{i + 1}.</td>
                                            <td className="border border-black px-2 py-1 font-medium">{row.brand}</td>
                                            {PLATFORMS.map(p => (
                                                <td key={p} className="border border-black px-1 py-1 text-center">
                                                    {/* @ts-ignore */}
                                                    {row.platforms[p] ? <div className="font-bold text-[11pt] leading-none shrink-0 inline-block">✓</div> : <div className="w-3.5 h-3.5 border border-black mx-auto"></div>}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </section>

                        <section className="bg-slate-50/30 p-3 border-l-4 border-black border-y border-r leading-relaxed">
                            <h2 className="font-bold text-[10.5pt] uppercase mb-2 underline">2. Employee Social Media Engagement Commitment</h2>
                            <p className="italic text-[9.5pt] mb-2 font-medium">I hereby confirm and agree that:</p>
                            <ul className="space-y-1.5 text-[9.5pt] text-justify ml-6">
                                <li className="relative"><span className="absolute -left-4">•</span> I will regularly Like, Comment, and Share all important posts published on the official social media pages of the Company and its associated brands.</li>
                                <li className="relative"><span className="absolute -left-4">•</span> I will not post any negative or inappropriate comments about the Company on any platform.</li>
                                <li className="relative"><span className="absolute -left-4">•</span> I will arrange at least 10 nos genuine Google Review for each brand/page listed above, ensuring all reviews follow ethical and positive communication guidelines.</li>
                                <li className="relative"><span className="absolute -left-4">•</span> I understand that social media engagement is part of my professional responsibility and supports the Company’s branding efforts.</li>
                                <li className="relative"><span className="absolute -left-4">•</span> Any misuse of social media, including posting harmful content, may result in disciplinary action.</li>
                            </ul>

                            <div className="mt-8 pt-4 border-t border-black">
                                <h3 className="font-bold text-[10.5pt] mb-4 uppercase underline tracking-tight">3. Employee Declaration</h3>
                                <p className="text-[9.5pt] italic mb-6">I confirm that all the above information is accurate and that I have fulfilled the required actions.</p>

                                <div className="flex justify-between items-end px-4 mb-4">
                                    <div className="flex flex-col gap-6 items-start">
                                        <div className="flex items-end gap-2 shrink-0">
                                            <span className="font-bold text-[10pt] shrink-0">Employee Name & Signature:</span>
                                            <div className="w-48 border-b border-black font-bold uppercase pb-1 text-[9pt]">{formData.candidateName}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-end gap-2 shrink-0">
                                        <span className="font-bold text-[10pt] mb-1">Date:</span>
                                        <div className="w-32 border-b border-black text-center pb-1 font-medium">{formData.date}</div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <div className="w-full border-t-2 border-black pt-4 mt-8">
                            <h3 className="font-bold text-[11pt] uppercase mb-4 underline">4. HR Verification</h3>
                            <p className="text-[10pt] italic mb-8">I verify that the employee has completed the required follow/engagement actions.</p>
                            <div className="flex justify-between items-end px-4">
                                <div className="flex items-end gap-2 shrink-0">
                                    <span className="font-bold text-[10pt] mb-1 shrink-0">HR Name & Signature:</span>
                                    <div className="w-48 border-b border-black h-5"></div>
                                </div>
                                <div className="flex items-end gap-2 shrink-0">
                                    <span className="font-bold text-[10pt] mb-1">Date:</span>
                                    <div className="w-32 border-b border-black h-4"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @media print {
                    @page { margin: 0; size: auto; }
                    body { -webkit-print-color-adjust: exact; background-color: white !important; }
                    .page-container { background: transparent !important; padding: 0 !important; }
                    .no-print { display: none !important; }
                    @page { margin: 15mm 0; }
                }
            `}</style>
        </div>
    );
}

export default Step19EngagementConfirmation;
