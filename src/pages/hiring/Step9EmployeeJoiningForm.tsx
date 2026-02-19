import { useState, useEffect } from 'react';
import {
    ClipboardList, Check, Save,
    RotateCcw, Search, Users, Plus, ChevronDown, Loader2, Printer
} from 'lucide-react';
import { FormField, FormInput, FormSelect, FormRadioGroup, FormTextarea } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable } from '@/components/common/DataTable';
import { DEPARTMENTS } from '@/utils/constants';
import { showSuccessAlert, showErrorAlert } from '@/utils/alerts';
import { joiningApi } from '@/lib/api';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

export function Step9EmployeeJoiningForm() {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [dataList, setDataList] = useState<any[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        // 1. PERSONAL DETAILS
        fullName: '',
        gender: '',
        fatherMotherName: '',
        dob: '',
        bloodGroup: '',
        nationality: 'Indian',
        maritalStatus: '',

        // 2. CONTACT DETAILS
        currentAddress: '',
        mobileNumber: '',
        alternateNumber: '',
        personalEmailId: '',

        // 3. POSITION & EMPLOYMENT DETAILS
        designation: '',
        department: '',
        joiningDate: '',
        reportingManager: '',
        workLocation: 'Head Office (Mohannagar, Ghaziabad)',
        employeeCategory: '',

        // 4. IDENTIFICATION DETAILS
        aadhaarNumber: '',
        panNumber: '',
        drivingLicense: '',
        passportNumber: '',

        // 5. BANK ACCOUNT DETAILS
        accountHolderName: '',
        bankName: '',
        branchName: '',
        accountNumber: '',
        ifscCode: '',

        // 6. EMERGENCY CONTACT DETAILS
        emergencyName: '',
        emergencyRelationship: '',
        emergencyMobile: '',
        emergencyAlternate: '',
        emergencyAddress: '',

        // 7. EDUCATION DETAILS
        education: [
            { id: '1', qualification: '10th', institution: '', year: '', percentage: '', submittals: 'No' },
            { id: '2', qualification: '12th', institution: '', year: '', percentage: '', submittals: 'No' },
            { id: '3', qualification: 'Graduation', institution: '', year: '', percentage: '', submittals: 'No' },
            { id: '4', qualification: 'Post Graduation', institution: '', year: '', percentage: '', submittals: 'No' },
            { id: '5', qualification: 'Other', institution: '', year: '', percentage: '', submittals: 'No' },
        ],

        // 8. PREVIOUS EMPLOYMENT DETAILS
        lastEmployerName: '',
        lastDesignation: '',
        lastDoj: '',
        lastDol: '',
        totalExperience: '',
        lastSalary: '',
        reasonForLeaving: '',

        // 9. DOCUMENT SUBMISSION STATUS
        docs: [
            { id: '1', name: 'Aadhaar Card', status: 'No' },
            { id: '2', name: 'PAN Card', status: 'No' },
            { id: '3', name: '10th Marksheet', status: 'No' },
            { id: '4', name: '12th Marksheet', status: 'No' },
            { id: '5', name: 'Graduation Certificate', status: 'No' },
            { id: '6', name: 'Experience Letters', status: 'No' },
            { id: '7', name: 'Last 3 Salary Slips', status: 'No' },
        ],
        verifiedBy: '',

        // 10. DECLARATIONS & APPROVALS
        employeeSignature: '',
        employeeSignDate: '',
        hrVerifiedBy: '',
        hrDesignation: '',
        hrDate: '',
        hrRemarks: '',
    });

    const fetchForms = async () => {
        try {
            setLoading(true);
            const data = await joiningApi.getAll();
            setDataList(data);
        } catch (error) {
            showErrorAlert('Error', 'Failed to fetch joining records');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchForms();
    }, []);

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleEducationChange = (id: string, field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            education: prev.education.map(item => item.id === id ? { ...item, [field]: value } : item)
        }));
    };

    const handleDocStatusChange = (id: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            docs: prev.docs.map(item => item.id === id ? { ...item, status: value } : item)
        }));
    };

    const handleSave = async () => {
        try {
            if (editingId) {
                await joiningApi.update(editingId, formData);
                showSuccessAlert('Success', 'Joining record updated successfully');
            } else {
                await joiningApi.create(formData);
                showSuccessAlert('Success', 'Joining documentation record created successfully');
            }
            setShowForm(false);
            setEditingId(null);
            fetchForms();
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to save record');
        }
    };

    const SectionHeader = ({ id, title, subText }: { id: number, title: string, subText?: string }) => (
        <div className="flex items-center justify-between border-b border-slate-100 pb-1 mb-4">
            <h3 className="text-xs font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
                <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">{id}</span>
                {title}
            </h3>
            {subText && <span className="text-[10px] text-slate-500 font-medium italic">{subText}</span>}
        </div>
    );

    const deptOptions = DEPARTMENTS.map(dept => ({ value: dept, label: dept }));

    return (
        <div className="page-container bg-slate-50/50 min-h-screen pb-10">
            <PageHeader
                title="EMPLOYEE JOINING FORM"
                rightElement={
                    <div className="flex items-center gap-2 no-print">
                        {!showForm && (
                            <button
                                onClick={() => setShowForm(true)}
                                className="btn btn-sm bg-green-700 text-white hover:bg-green-800 rounded-[2px] font-bold h-8 px-4 flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                <span>NEW JOINING ENTRY</span>
                            </button>
                        )}
                        <PrintButton />
                    </div>
                }
            />

            <PrintHeader
                title="Step 9 - Employee Joining Form"
                subtitle="(To be filled on the first day of joining)"
            />

            {showForm ? (
                <div className="section-card shadow-sm border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300 no-print">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <ClipboardList className="h-4 w-4 text-[#0d3c68]" />
                            Employee Onboarding Information Sheet
                        </h2>
                        <button
                            onClick={() => {
                                setShowForm(false);
                                setEditingId(null);
                            }}
                            className="text-[11px] font-bold text-red-500 hover:text-red-700 uppercase tracking-tight"
                        >
                            Cancel
                        </button>
                    </div>

                    <div className="p-5 space-y-4">
                        {/* 1. PERSONAL DETAILS */}
                        <div className="space-y-4">
                            <SectionHeader id={1} title="Personal Details" subText="Basic Identity Information" />
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                <FormField label="1. Full Name (as per Aadhaar):" required className="md:col-span-2">
                                    <FormInput value={formData.fullName} onChange={(e) => handleChange('fullName', e.target.value)} required />
                                </FormField>
                                <FormField label="2. Gender:" required>
                                    <FormSelect
                                        options={['Male', 'Female', 'Other'].map(opt => ({ value: opt, label: opt }))}
                                        value={formData.gender}
                                        onChange={(e) => handleChange('gender', e.target.value)}
                                        required
                                    />
                                </FormField>
                                <FormField label="3. Date of Birth:" required>
                                    <FormInput type="date" value={formData.dob} onChange={(e) => handleChange('dob', e.target.value)} required />
                                </FormField>
                                <FormField label="4. Blood Group:">
                                    <FormSelect
                                        options={['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(opt => ({ value: opt, label: opt }))}
                                        value={formData.bloodGroup}
                                        onChange={(e) => handleChange('bloodGroup', e.target.value)}
                                    />
                                </FormField>
                                <FormField label="5. Parent's Name:" required className="md:col-span-2">
                                    <FormInput value={formData.fatherMotherName} onChange={(e) => handleChange('fatherMotherName', e.target.value)} required />
                                </FormField>
                                <FormField label="6. Nationality:" required>
                                    <FormInput value={formData.nationality} onChange={(e) => handleChange('nationality', e.target.value)} readOnly className="bg-slate-50" />
                                </FormField>
                                <FormField label="7. Marital Status:" className="md:col-span-2">
                                    <FormSelect
                                        options={['Single', 'Married', 'Divorced', 'Widowed'].map(opt => ({ value: opt, label: opt }))}
                                        value={formData.maritalStatus}
                                        onChange={(e) => handleChange('maritalStatus', e.target.value)}
                                    />
                                </FormField>
                            </div>
                        </div>

                        {/* 2. CONTACT DETAILS */}
                        <div className="space-y-4">
                            <SectionHeader id={2} title="Contact Details" subText="Current Communication Info" />
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                <FormField label="8. Current Address:" required>
                                    <FormInput
                                        type="text"
                                        value={formData.currentAddress}
                                        onChange={(e) => handleChange("currentAddress", e.target.value)}
                                        required
                                    />
                                </FormField>
                                <FormField label="9. Mobile Number:" required>
                                    <FormInput
                                        type="tel"
                                        value={formData.mobileNumber}
                                        onChange={(e) => handleChange("mobileNumber", e.target.value)}
                                        required
                                    />
                                </FormField>
                                <FormField label="10. Alternate No.:">
                                    <FormInput
                                        type="tel"
                                        value={formData.alternateNumber}
                                        onChange={(e) => handleChange("alternateNumber", e.target.value)}
                                    />
                                </FormField>
                                <FormField label="11. Personal Email ID:" required>
                                    <FormInput
                                        type="email"
                                        value={formData.personalEmailId}
                                        onChange={(e) => handleChange("personalEmailId", e.target.value)}
                                        required
                                    />
                                </FormField>
                            </div>
                        </div>

                        {/* 3. POSITION & EMPLOYMENT */}
                        <div className="space-y-4">
                            <SectionHeader id={3} title="Position & Employment Details" subText="Job Role & Allocation" />
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <FormField label="12. Designation:" required>
                                    <FormInput value={formData.designation} onChange={(e) => handleChange('designation', e.target.value)} required />
                                </FormField>
                                <FormField label="13. Department:" required>
                                    <FormSelect options={deptOptions} value={formData.department} onChange={(e) => handleChange('department', e.target.value)} required />
                                </FormField>
                                <FormField label="14. Reporting Manager:" required>
                                    <FormInput value={formData.reportingManager} onChange={(e) => handleChange('reportingManager', e.target.value)} required />
                                </FormField>
                                <FormField label="15. Date of Joining:" required>
                                    <FormInput type="date" value={formData.joiningDate} onChange={(e) => handleChange('joiningDate', e.target.value)} required />
                                </FormField>
                                <FormField label="16. Work Location:" className="md:col-span-2">
                                    <FormInput value={formData.workLocation} readOnly className="bg-slate-50 font-normal" />
                                </FormField>
                                <FormField label="17. Employee Category:" required className="md:col-span-2">
                                    <FormRadioGroup
                                        name="category"
                                        options={[
                                            { value: 'Full-Time', label: 'Full-Time' },
                                            { value: 'Part-Time', label: 'Part-Time' },
                                            { value: 'Contract', label: 'Contract' },
                                            { value: 'Intern', label: 'Intern' }
                                        ]}
                                        value={formData.employeeCategory}
                                        onChange={(val) => handleChange('employeeCategory', val)}
                                        className="h-7"
                                    />
                                </FormField>
                            </div>
                        </div>

                        {/* 4 & 5. ID & BANK */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <SectionHeader id={4} title="Identification Details" />
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField label="18. Aadhaar No:" required>
                                        <FormInput value={formData.aadhaarNumber} onChange={(e) => handleChange('aadhaarNumber', e.target.value)} required />
                                    </FormField>
                                    <FormField label="19. PAN Number:" required>
                                        <FormInput value={formData.panNumber} onChange={(e) => handleChange('panNumber', e.target.value)} required />
                                    </FormField>
                                    <FormField label="20. Driving License:">
                                        <FormInput value={formData.drivingLicense} onChange={(e) => handleChange('drivingLicense', e.target.value)} />
                                    </FormField>
                                    <FormField label="21. Passport No:">
                                        <FormInput value={formData.passportNumber} onChange={(e) => handleChange('passportNumber', e.target.value)} />
                                    </FormField>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <SectionHeader id={5} title="Bank Account Details" subText="For Salary Processing" />
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField label="22. Account Holder:" required className="col-span-1">
                                        <FormInput value={formData.accountHolderName} onChange={(e) => handleChange('accountHolderName', e.target.value)} required />
                                    </FormField>
                                    <FormField label="23. Bank Name:" required>
                                        <FormInput value={formData.bankName} onChange={(e) => handleChange('bankName', e.target.value)} required />
                                    </FormField>
                                    <FormField label="24. Branch Name:" required>
                                        <FormInput value={formData.branchName} onChange={(e) => handleChange('branchName', e.target.value)} required />
                                    </FormField>
                                    <FormField label="25. IFSC Code:" required>
                                        <FormInput value={formData.ifscCode} onChange={(e) => handleChange('ifscCode', e.target.value)} required />
                                    </FormField>
                                    <FormField label="26. Account Number:" required className="col-span-1">
                                        <FormInput value={formData.accountNumber} onChange={(e) => handleChange('accountNumber', e.target.value)} required />
                                    </FormField>
                                </div>
                            </div>
                        </div>

                        {/* 6. EMERGENCY CONTACT */}
                        <div className="space-y-4">
                            <SectionHeader id={6} title="Emergency Contact Details" />
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <FormField label="27. Contact Name:" required className="md:col-span-1">
                                    <FormInput value={formData.emergencyName} onChange={(e) => handleChange('emergencyName', e.target.value)} required />
                                </FormField>
                                <FormField label="28. Relationship:" required>
                                    <FormInput value={formData.emergencyRelationship} onChange={(e) => handleChange('emergencyRelationship', e.target.value)} required />
                                </FormField>
                                <FormField label="29. Mobile No.:" required>
                                    <FormInput type="tel" value={formData.emergencyMobile} onChange={(e) => handleChange('emergencyMobile', e.target.value)} required />
                                </FormField>
                                <FormField label="30. Alternate No.:">
                                    <FormInput type="tel" value={formData.emergencyAlternate} onChange={(e) => handleChange('emergencyAlternate', e.target.value)} />
                                </FormField>
                                <FormField label="31. Contact's Address:" required className="md:col-span-2">
                                    <FormInput value={formData.emergencyAddress} onChange={(e) => handleChange('emergencyAddress', e.target.value)} required />
                                </FormField>
                            </div>
                        </div>

                        {/* 7. EDUCATION */}
                        <div className="space-y-4">
                            <SectionHeader id={7} title="Education Details" subText="Academic Credentials" />
                            <div className="overflow-hidden rounded-[2px]">
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th className="text-left w-40">Qualification</th>
                                            <th className="text-left">Institution / University</th>
                                            <th className="text-center w-32">Year</th>
                                            <th className="text-center w-32">%/Grade</th>
                                            <th className="text-center w-32">Submittals</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {formData.education.map((edu) => (
                                            <tr key={edu.id}>
                                                <td className="text-[12px] font-bold text-[#0d3c68] bg-slate-50/30">{edu.qualification}</td>
                                                <td className="p-0">
                                                    <input
                                                        type="text"
                                                        className="w-full h-4 px-4 text-[12px] focus:outline-none focus:bg-slate-50 bg-transparent border-0"
                                                        value={edu.institution}
                                                        onChange={(e) => handleEducationChange(edu.id, 'institution', e.target.value)}
                                                    />
                                                </td>
                                                <td className="p-0">
                                                    <input
                                                        type="text"
                                                        className="w-full h-8 px-2 text-[12px] text-center focus:outline-none focus:bg-slate-50 bg-transparent border-0"
                                                        value={edu.year}
                                                        onChange={(e) => handleEducationChange(edu.id, 'year', e.target.value)}
                                                    />
                                                </td>
                                                <td className="p-0">
                                                    <input
                                                        type="text"
                                                        className="w-full h-8 px-2 text-[12px] text-center focus:outline-none focus:bg-slate-50 bg-transparent border-0"
                                                        value={edu.percentage}
                                                        onChange={(e) => handleEducationChange(edu.id, 'percentage', e.target.value)}
                                                    />
                                                </td>
                                                <td className="p-0">
                                                    <select
                                                        className="w-full h-8 text-[12px] text-center cursor-pointer focus:outline-none bg-transparent border-0"
                                                        value={edu.submittals}
                                                        onChange={(e) => handleEducationChange(edu.id, 'submittals', e.target.value)}
                                                    >
                                                        <option value="No">No</option>
                                                        <option value="Yes">Yes</option>
                                                    </select>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* 8. PREVIOUS EMPLOYMENT */}
                        <div className="space-y-4">
                            <SectionHeader id={8} title="Previous Employment Details" subText="Last Job Highlights" />
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <FormField label="32. Last Employer Name:" className="md:col-span-1">
                                    <FormInput value={formData.lastEmployerName} onChange={(e) => handleChange('lastEmployerName', e.target.value)} />
                                </FormField>
                                <FormField label="33. Last Designation:">
                                    <FormInput value={formData.lastDesignation} onChange={(e) => handleChange('lastDesignation', e.target.value)} />
                                </FormField>
                                <FormField label="34. Last CTC:">
                                    <FormInput value={formData.lastSalary} onChange={(e) => handleChange('lastSalary', e.target.value)} />
                                </FormField>
                                <FormField label="35. Date of Joining:">
                                    <FormInput type="date" value={formData.lastDoj} onChange={(e) => handleChange('lastDoj', e.target.value)} />
                                </FormField>
                                <FormField label="36. Date of Leaving:">
                                    <FormInput type="date" value={formData.lastDol} onChange={(e) => handleChange('lastDol', e.target.value)} />
                                </FormField>
                                <FormField label="37. Experience (Years):">
                                    <FormInput value={formData.totalExperience} onChange={(e) => handleChange('totalExperience', e.target.value)} />
                                </FormField>
                                <FormField label="38. Reason for Leaving:">
                                    <FormInput value={formData.reasonForLeaving} onChange={(e) => handleChange('reasonForLeaving', e.target.value)} />
                                </FormField>
                            </div>
                        </div>

                        {/* 9. DOCUMENT STATUS */}
                        <div className="space-y-4">
                            <SectionHeader id={9} title="Document Submission Status" subText="Mandatory Checklist" />
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-1">
                                {formData.docs.map((doc) => (
                                    <div key={doc.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-2 rounded">
                                        <label className="flex items-center gap-2 cursor-pointer group flex-1">
                                            <span className="text-[12px] font-normal text-slate-700 group-hover:text-[#0d3c68] transition-colors">{doc.id}. {doc.name}</span>
                                        </label>
                                        <div className="relative flex items-center justify-center">
                                            <input
                                                type="checkbox"
                                                className="peer appearance-none w-4 h-4 border-2 border-[#0d3c68]/30 rounded-[2px] checked:bg-[#0d3c68] checked:border-[#0d3c68] transition-all cursor-pointer"
                                                checked={doc.status === 'Yes'}
                                                onChange={(e) => handleDocStatusChange(doc.id, e.target.checked ? 'Yes' : 'No')}
                                            />
                                            <Check className="absolute h-3 w-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4">
                                <FormField label="Verified By:">
                                    <FormInput
                                        value={formData.verifiedBy}
                                        onChange={(e) => handleChange('verifiedBy', e.target.value)}
                                        placeholder="Name of the person who verified original documents"
                                    />
                                </FormField>
                            </div>
                        </div>

                        {/* 10. DECISION MATRIX / DECLARATIONS */}
                        <div className="space-y-2 pt-4">
                            <SectionHeader id={10} title="Smart Declarations & HR Matrix" />
                            <div className="bg-slate-50/50 p-4 rounded border border-slate-100 space-y-6">
                                <div className="space-y-4">
                                    <h4 className="text-[11px] font-bold text-slate-900 uppercase border-l-2 border-[#0d3c68] pl-2">10.1 Employee Undertaking</h4>
                                    <p className="text-[12px] text-slate-600 italic leading-relaxed">
                                        I hereby declare that all information provided in this form is true, complete, and correct to the best of my knowledge.
                                        I understand that any false or misleading information discovered later may lead to immediate termination of my employment contract.
                                    </p>
                                    <div className="grid grid-cols-2 gap-8">
                                        <FormField label="Candidate Signature Date:">
                                            <FormInput type="date" value={formData.employeeSignDate} onChange={(e) => handleChange('employeeSignDate', e.target.value)} />
                                        </FormField>
                                        <div className="pt-5 border-b border-slate-300 text-center">
                                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Signature of Candidate</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 pt-2 border-t border-slate-100">
                                    <h4 className="text-[11px] font-bold text-slate-900 uppercase border-l-2 border-green-600 pl-2">10.2 HR Verification & Final Approval</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                        <FormField label="HR Verified By:">
                                            <FormInput value={formData.hrVerifiedBy} onChange={(e) => handleChange('hrVerifiedBy', e.target.value)} className="h-10" />
                                        </FormField>
                                        <FormField label="Designation:">
                                            <FormInput value={formData.hrDesignation} onChange={(e) => handleChange('hrDesignation', e.target.value)} className="h-10" />
                                        </FormField>
                                        <FormField label="Date:">
                                            <FormInput type="date" value={formData.hrDate} onChange={(e) => handleChange('hrDate', e.target.value)} className="h-10" />
                                        </FormField>
                                        <FormField label="HR Remarks:">
                                            <FormInput value={formData.hrRemarks} onChange={(e) => handleChange('hrRemarks', e.target.value)} placeholder="Final HR comments..." className="h-10" />
                                        </FormField>
                                    </div>

                                    {/* FORM FOOTER */}
                                    <div className="flex flex-col sm:flex-row justify-end items-center gap-2 pt-2">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEditingId(null);
                                                setFormData({
                                                    fullName: '', gender: '', fatherMotherName: '', dob: '', bloodGroup: '', nationality: 'Indian', maritalStatus: '',
                                                    currentAddress: '', mobileNumber: '', alternateNumber: '', personalEmailId: '', designation: '', department: '', joiningDate: '',
                                                    reportingManager: '', workLocation: 'Head Office (Mohannagar, Ghaziabad)', employeeCategory: '', aadhaarNumber: '', panNumber: '',
                                                    drivingLicense: '', passportNumber: '', accountHolderName: '', bankName: '', branchName: '', accountNumber: '', ifscCode: '',
                                                    emergencyName: '', emergencyRelationship: '', emergencyMobile: '', emergencyAlternate: '', emergencyAddress: '',
                                                    education: [
                                                        { id: '1', qualification: '10th', institution: '', year: '', percentage: '', submittals: 'No' },
                                                        { id: '2', qualification: '12th', institution: '', year: '', percentage: '', submittals: 'No' },
                                                        { id: '3', qualification: 'Graduation', institution: '', year: '', percentage: '', submittals: 'No' },
                                                        { id: '4', qualification: 'Post Graduation', institution: '', year: '', percentage: '', submittals: 'No' },
                                                        { id: '5', qualification: 'Other', institution: '', year: '', percentage: '', submittals: 'No' }
                                                    ],
                                                    lastEmployerName: '', lastDesignation: '', lastDoj: '', lastDol: '', totalExperience: '', lastSalary: '', reasonForLeaving: '',
                                                    docs: [
                                                        { id: '1', name: 'Aadhaar Card', status: 'No' },
                                                        { id: '2', name: 'PAN Card', status: 'No' },
                                                        { id: '3', name: '10th Marksheet', status: 'No' },
                                                        { id: '4', name: '12th Marksheet', status: 'No' },
                                                        { id: '5', name: 'Graduation Certificate', status: 'No' },
                                                        { id: '6', name: 'Experience Letters', status: 'No' },
                                                        { id: '7', name: 'Last 3 Salary Slips', status: 'No' }
                                                    ],
                                                    verifiedBy: '', employeeSignature: '', employeeSignDate: '', hrVerifiedBy: '', hrDesignation: '', hrDate: '', hrRemarks: ''
                                                });
                                            }}
                                            className="group flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all rounded-[2px]"
                                        >
                                            <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-45" />
                                            RESET FORM
                                        </button>
                                        <button
                                            onClick={handleSave}
                                            className="flex items-center gap-2 px-8 py-2 text-xs font-bold bg-[#0d3c68] text-white hover:bg-[#0a2e50] shadow-md hover:shadow-lg transition-all rounded-[2px] tracking-wide"
                                        >
                                            <Save className="h-4 w-4" />
                                            SAVE JOINING FORM
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="section-card no-print animate-in fade-in duration-500 shadow-sm border-slate-200">
                    <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                            <Users className="h-4 w-4 text-[#0d3c68]" />
                            Day 1 Joining Records
                        </h2>
                    </div>
                    <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
                        <div className="flex-1 max-w-sm relative">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                            <input
                                type="text"
                                className="w-full h-8 pl-9 pr-4 text-[12px] border border-slate-200 rounded-[2px] focus:outline-none focus:ring-1 focus:ring-[#0d3c68] focus:border-[#0d3c68] transition-all"
                                placeholder="Search records..."
                            />
                        </div>
                        <div className="text-[11px] font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full uppercase tracking-tight">
                            Total: {dataList.length} Employees
                        </div>
                    </div>
                    <div className="p-0">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center p-20 gap-4">
                                <Loader2 className="h-8 w-8 animate-spin text-[#0d3c68]" />
                                <p className="text-slate-500 font-medium">Loading joining records...</p>
                            </div>
                        ) : (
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
                                    { key: 'fullName', label: 'Employee Name', width: '200px' },
                                    { key: 'designation', label: 'Position', width: '180px' },
                                    {
                                        key: 'mobileNumber',
                                        label: 'Phone Number',
                                        width: '120px',
                                    },
                                    {
                                        key: 'personalEmailId',
                                        label: 'Email',
                                        width: '200px',
                                        render: (val: any) => (
                                            <a href={`mailto:${val}`} className="text-[#0d3c68] hover:underline transition-all block truncate">
                                                {val}
                                            </a>
                                        )
                                    },
                                    { key: 'department', label: 'Department', width: '150px' },
                                    {
                                        key: 'joiningDate',
                                        label: 'Joining Date',
                                        width: '120px',
                                        render: (val: any) => val ? new Date(val).toLocaleDateString() : 'N/A'
                                    },
                                    {
                                        key: 'approvalStatus',
                                        label: 'Verification',
                                        width: '130px',
                                        align: 'center',
                                        render: (val: any, row: any) => (
                                            <div className="relative inline-block">
                                                <select
                                                    defaultValue={val || 'Pending'}
                                                    className={cn(
                                                        "appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                                                        val === 'Verified'
                                                            ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                                                            : "bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100"
                                                    )}
                                                    onChange={async (e) => {
                                                        const newVal = e.target.value;
                                                        try {
                                                            await joiningApi.update(row._id, { approvalStatus: newVal });
                                                            showSuccessAlert('Success', `Verification status updated to ${newVal}`);
                                                            fetchForms();
                                                        } catch (error) {
                                                            showErrorAlert('Error', 'Failed to update verification status');
                                                        }
                                                    }}
                                                >
                                                    <option value="Verified">Verified</option>
                                                    <option value="Pending">Pending</option>
                                                </select>
                                                <ChevronDown
                                                    size={10}
                                                    className={cn(
                                                        "absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none",
                                                        val === 'Verified' ? "text-green-700" : "text-yellow-700"
                                                    )}
                                                />
                                            </div>
                                        ),
                                    },
                                    {
                                        key: 'status',
                                        label: 'Status',
                                        width: '130px',
                                        align: 'center',
                                        render: (val: any, row: any) => (
                                            <div className="relative inline-block">
                                                <select
                                                    value={val || 'active'}
                                                    className={cn(
                                                        "appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                                                        val === 'inactive'
                                                            ? "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                                                            : "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                                                    )}
                                                    onChange={async (e) => {
                                                        const newVal = e.target.value;
                                                        try {
                                                            await joiningApi.update(row._id, { status: newVal });
                                                            showSuccessAlert('Success', `Status updated to ${newVal}`);
                                                            fetchForms();
                                                        } catch (error) {
                                                            showErrorAlert('Error', 'Failed to update status');
                                                        }
                                                    }}
                                                >
                                                    <option value="active">Active</option>
                                                    <option value="inactive">Inactive</option>
                                                </select>
                                                <ChevronDown
                                                    size={10}
                                                    className={cn(
                                                        "absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none",
                                                        val === 'inactive' ? "text-red-700" : "text-green-700"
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
                                data={dataList}
                                onEdit={(row: any) => {
                                    setFormData(row);
                                    setEditingId(row._id);
                                    setShowForm(true);
                                }}
                                onDelete={async (row: any) => {
                                    if (window.confirm('Are you sure you want to delete this record?')) {
                                        try {
                                            await joiningApi.delete(row._id);
                                            showSuccessAlert('Success', 'Record deleted successfully');
                                            fetchForms();
                                        } catch (error) {
                                            showErrorAlert('Error', 'Failed to delete record');
                                        }
                                    }
                                }}
                                onView={(row: any) => {
                                    navigate(`/hiring/step-9/view/${row._id}`);
                                }}
                            />
                        )}
                    </div>
                </div>
            )}

            <style>{`
                .data-table td {
                    white-space: nowrap !important;
                    font-size: 11px !important;
                    padding: 8px 12px !important;
                    vertical-align: middle !important;
                }
                .data-table th {
                    white-space: nowrap !important;
                    font-size: 11px !important;
                    font-weight: 700 !important;
                    text-transform: uppercase !important;
                    background-color: #0d3c68 !important;
                    color: white !important;
                }
                @media print {
                    .section-card { box-shadow: none !important; border: 1px solid #e2e8f0 !important; }
                    .bg-[#0d3c68] { background-color: #0d3c68 !important; -webkit-print-color-adjust: exact; }
                    .text-white { color: white !important; }
                    .border-slate-200 { border-color: #e2e8f0 !important; }
                    .bg-slate-50 { background-color: #f8fafc !important; }
                    .btn, .no-print { display: none !important; }
                }
            `}</style>
        </div>
    );
}