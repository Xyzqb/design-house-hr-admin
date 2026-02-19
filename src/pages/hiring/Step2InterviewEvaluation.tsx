import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, Save, RotateCcw, Plus, Search, FileText, ChevronDown, Edit2, Trash2, Eye } from 'lucide-react';
import { FormField, FormInput, FormSelect, FormTextarea, FormRadioGroup } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { PrintButton } from '@/components/common/PrintButton';
import { PrintHeader } from '@/components/common/PrintHeader';
import { DataTable, StatusBadge } from '@/components/common/DataTable';
import { DEPARTMENTS } from '@/utils/constants';
import { CandidateStatus, StepRecord } from '@/types';
import { showSuccessAlert, showErrorAlert, showDeleteConfirmation } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { interviewApi } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';

// Rating Options for Competencies
const RATING_OPTIONS = [
  { value: '1', label: '1 - Poor' },
  { value: '2', label: '2 - Below Average' },
  { value: '3', label: '3 - Average' },
  { value: '4', label: '4 - Good' },
  { value: '5', label: '5 - Excellent' },
];

const COMPETENCIES = [
  { id: 1, name: 'Communication Excellence', measure: 'Clarity, articulation, confidence' },
  { id: 2, name: 'Role Knowledge', measure: 'Technical know-how, depth of understanding' },
  { id: 3, name: 'Work Experience Relevance', measure: 'Past roles matching our needs' },
  { id: 4, name: 'Problem Solving Ability', measure: 'Logic, structure, creativity' },
  { id: 5, name: 'Ownership & Attitude', measure: 'Responsibility, mindset, positivity' },
  { id: 6, name: 'Trainability & Learning Curve', measure: 'Ability to adapt fast' },
  { id: 7, name: 'Team Fit & Collaboration', measure: 'Team behaviour, compatibility' },
  { id: 8, name: 'Leadership Potential', measure: 'Decision-making, influence' },
  { id: 9, name: 'Cultural & Value Alignment', measure: 'Alignment with Design House ethos' },
  { id: 10, name: 'Overall Smart Impression', measure: 'Overall professional fit' },
];

export function Step2InterviewEvaluation() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [evaluations, setEvaluations] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const [formData, setFormData] = useState({
    _id: '',
    // CANDIDATE INFORMATION
    candidateName: '',
    department: '',
    position: '',
    contactNo: '',
    emailId: '',
    interviewDate: '',
    interviewMode: 'In-Office',
    interviewerName: '',

    // COMPETENCY RATINGS
    ratings: {} as Record<number, string>,

    // SUMMARY INSIGHTS
    topStrengths: '',
    improvementAreas: '',

    // DECISION MATRIX
    recommendation: '',
    salaryRangeFrom: '',
    salaryRangeTo: '',
    earliestJoining: '',

    // DECLARATIONS
    interviewerStatus: '',
    interviewerSignatureDate: '',

    hrReviewStatus: '',
    hrRemarks: '',
    hrName: '',
    hrSignatureDate: '',

    hodFinalStatus: '',
    reviewedByHOD: '',
    hodName: '',
    hodSignatureDate: '',
    status: 'active'
  });

  useEffect(() => {
    fetchEvaluations();
  }, []);

  const fetchEvaluations = async () => {
    try {
      setLoading(true);
      const data = await interviewApi.getAll();
      setEvaluations(data);
    } catch (error: any) {
      showErrorAlert('Error', error.message || 'Failed to fetch evaluations');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRatingChange = (id: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      ratings: { ...prev.ratings, [id]: value }
    }));
  };

  const handleReset = () => {
    setFormData({
      _id: '',
      candidateName: '',
      department: '',
      position: '',
      contactNo: '',
      emailId: '',
      interviewDate: '',
      interviewMode: 'In-Office',
      interviewerName: '',
      ratings: {},
      topStrengths: '',
      improvementAreas: '',
      recommendation: '',
      salaryRangeFrom: '',
      salaryRangeTo: '',
      earliestJoining: '',
      interviewerStatus: '',
      interviewerSignatureDate: '',
      hrReviewStatus: '',
      hrRemarks: '',
      hrName: '',
      hrSignatureDate: '',
      hodFinalStatus: '',
      reviewedByHOD: '',
      hodName: '',
      hodSignatureDate: '',
      status: 'active'
    });
    setIsEditing(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { _id, ...submitData } = formData;

      if (isEditing) {
        await interviewApi.update(_id, formData);
        showSuccessAlert('Updated', 'Evaluation has been updated successfully.');
      } else {
        await interviewApi.create(submitData);
        showSuccessAlert('Saved', 'Interview evaluation has been recorded successfully.');
      }
      setShowForm(false);
      handleReset();
      fetchEvaluations();
    } catch (error: any) {
      showErrorAlert('Error', error.message || 'Failed to save evaluation');
    }
  };

  const handleEdit = (evaluation: any) => {
    setFormData({
      ...evaluation,
      interviewDate: evaluation.interviewDate ? evaluation.interviewDate.split('T')[0] : '',
      earliestJoining: evaluation.earliestJoining ? evaluation.earliestJoining.split('T')[0] : '',
      interviewerSignatureDate: evaluation.interviewerSignatureDate ? evaluation.interviewerSignatureDate.split('T')[0] : '',
      hrSignatureDate: evaluation.hrSignatureDate ? evaluation.hrSignatureDate.split('T')[0] : '',
      hodSignatureDate: evaluation.hodSignatureDate ? evaluation.hodSignatureDate.split('T')[0] : '',
    });
    setIsEditing(true);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    const confirmed = await showDeleteConfirmation();
    if (confirmed) {
      try {
        await interviewApi.delete(id);
        fetchEvaluations();
        showSuccessAlert('Deleted', 'Record deleted successfully');
      } catch (error: any) {
        showErrorAlert('Error', error.message || 'Failed to delete evaluation');
      }
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await interviewApi.update(id, { status: newStatus });
      fetchEvaluations();
    } catch (error: any) {
      showErrorAlert('Error', 'Failed to update status');
    }
  };

  const onView = (id: string) => {
    navigate(`/hiring/step-2/view/${id}`);
  };

  const filteredEvaluations = evaluations.filter(ev =>
    ev.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ev.emailId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ev.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const deptOptions = DEPARTMENTS.map(dept => ({ value: dept, label: dept }));

  return (
    <div className="page-container bg-slate-50/50 min-h-full pb-10">
      <PageHeader
        title="INTERVIEW EVALUATION"
        rightElement={
          <div className="flex items-center gap-2">
            {!showForm && (
              <button
                onClick={() => {
                  handleReset();
                  setShowForm(true);
                }}
                className="btn btn-sm bg-green-700 text-white hover:bg-green-800 rounded-[2px] font-bold h-8 px-4 flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                <span>NEW EVALUATION</span>
              </button>
            )}
            <PrintButton />
          </div>
        }
      />

      <PrintHeader title="Step 2 - Interview Evaluation" subtitle="Candidate Interview Assessment (Filled by Recruitment Division)" />

      {showForm ? (
        <div className="section-card shadow-sm border-slate-200 overflow-hidden">
          {/* FORM HEADER */}
          <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
              <ClipboardList className="h-4 w-4 text-[#0d3c68]" />
              Interview Evaluation Sheet (Filled by Recruitment Division)
            </h2>
            <button
              onClick={() => setShowForm(false)}
              className="text-[11px] font-bold text-red-500 hover:text-red-700 uppercase tracking-tight"
            >
              Cancel
            </button>
          </div>

          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* SECTION 1: CANDIDATE INFORMATION */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                  <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">1</span>
                  Candidate Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <FormField label="1. Candidate Name:" required>
                    <FormInput value={formData.candidateName} onChange={(e) => handleChange('candidateName', e.target.value)} required />
                  </FormField>
                  <FormField label="2. Department:" required>
                    <FormSelect
                      placeholder="Select Department"
                      options={deptOptions}
                      value={formData.department}
                      onChange={(e) => handleChange('department', e.target.value)}
                      required
                    />
                  </FormField>
                  <FormField label="3. Position:" required>
                    <FormInput value={formData.position} onChange={(e) => handleChange('position', e.target.value)} required />
                  </FormField>
                  <FormField label="4. Contact No.:" required>
                    <FormInput type="tel" value={formData.contactNo} onChange={(e) => handleChange('contactNo', e.target.value)} required />
                  </FormField>

                  <FormField label="5. Email ID:" required>
                    <FormInput type="email" value={formData.emailId} onChange={(e) => handleChange('emailId', e.target.value)} required />
                  </FormField>
                  <FormField label="6. Interview Date:" required>
                    <FormInput type="date" value={formData.interviewDate} onChange={(e) => handleChange('interviewDate', e.target.value)} required />
                  </FormField>
                  <FormField label="7. Interview Mode:" required>
                    <FormSelect
                      value={formData.interviewMode}
                      onChange={(e) => handleChange('interviewMode', e.target.value)}
                      options={[
                        { value: 'In-Office', label: 'In-Office' },
                        { value: 'Online', label: 'Online' }
                      ]}
                    />
                  </FormField>
                  <FormField label="8. Interviewer Name:" required className="md:col-span-2">
                    <FormInput value={formData.interviewerName} onChange={(e) => handleChange('interviewerName', e.target.value)} required />
                  </FormField>
                </div>
              </div>

              {/* SECTION 2: SMART COMPETENCY ASSESSMENT */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between border-b border-slate-100">
                  <h3 className="text-xs font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">2</span>
                    Smart Competency Assessment
                  </h3>
                  <span className="text-[10px] text-slate-500 font-medium italic">Rate each competency on a 5-point scale</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-slate-50/80">
                        <th className="border border-slate-200 px-3 py-2 text-left text-[11px] font-bold text-[#0d3c68] uppercase w-12">Sr.</th>
                        <th className="border border-slate-200 px-3 py-2 text-left text-[11px] font-bold text-[#0d3c68] uppercase w-1/4">Competency</th>
                        <th className="border border-slate-200 px-3 py-2 text-left text-[11px] font-bold text-[#0d3c68] uppercase">What It Measures</th>
                        <th className="border border-slate-200 px-3 py-2 text-left text-[11px] font-bold text-[#0d3c68] uppercase w-48">Rating (1-5)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPETENCIES.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                          <td className="border border-slate-200 px-3 py-2 text-[12px] font-medium text-slate-600 text-center">{c.id}</td>
                          <td className="border border-slate-200 px-3 py-2 text-[12px] font-bold text-slate-900">{c.name}</td>
                          <td className="border border-slate-200 px-3 py-2 text-[12px] text-slate-600 italic leading-snug">{c.measure}</td>
                          <td className="border border-slate-200 px-2 py-1">
                            <FormSelect
                              placeholder="Select Rating"
                              value={formData.ratings[c.id] || ''}
                              onChange={(e) => handleRatingChange(c.id, e.target.value)}
                              options={RATING_OPTIONS}
                              className="h-8 text-[12px]"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SECTION 3: SUMMARY INSIGHTS */}
              <div className="space-y-2 pt-2">
                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-0.5 flex items-center gap-2 uppercase tracking-wide">
                  <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">3</span>
                  Smart Summary Insights
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <FormField label="Top Strengths (Smart Points):">
                    <FormTextarea rows={3} value={formData.topStrengths} onChange={(e) => handleChange('topStrengths', e.target.value)} placeholder="Enter key candidate strengths..." />
                  </FormField>
                  <FormField label="Improvement Areas (Action Points):">
                    <FormTextarea rows={3} value={formData.improvementAreas} onChange={(e) => handleChange('improvementAreas', e.target.value)} placeholder="Enter areas for further development..." />
                  </FormField>
                </div>
              </div>

              {/* SECTION 4: SMART DECISION MATRIX */}
              <div className="space-y-2 pt-2">
                <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-0.5 flex items-center gap-2 uppercase tracking-wide">
                  <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">4</span>
                  Smart Decision Matrix
                </h3>
                <div className="bg-slate-50/50 p-3 rounded border border-slate-100 space-y-2">
                  <FormField label="Recommendation (Choose most appropriate):" required>
                    <FormRadioGroup
                      name="recommendation"
                      options={[
                        { value: 'Strongly Recommend', label: 'Strongly Recommend – Excellent-Hire immediately' },
                        { value: 'Recommend', label: 'Recommend – Good fit, can proceed' },
                        { value: 'On Hold', label: 'On Hold – Acceptable, compare with more profiles' },
                        { value: 'Not Recommended', label: 'Not Recommended – Not fit for this position' }
                      ]}
                      value={formData.recommendation}
                      onChange={(val) => handleChange('recommendation', val)}
                      className="gap-6"
                    />
                  </FormField>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-end gap-2">
                      <FormField label="Proposed Salary Range:" className="flex-1">
                        <FormInput placeholder="From" value={formData.salaryRangeFrom} onChange={(e) => handleChange('salaryRangeFrom', e.target.value)} className="h-8" />
                      </FormField>
                      <div className="mb-2 text-slate-400 font-bold text-xs">to</div>
                      <FormInput placeholder="To" className="flex-1 h-8" value={formData.salaryRangeTo} onChange={(e) => handleChange('salaryRangeTo', e.target.value)} />
                    </div>
                    <FormField label="Earliest Joining (Expected):">
                      <FormInput type="date" value={formData.earliestJoining} onChange={(e) => handleChange('earliestJoining', e.target.value)} />
                    </FormField>
                  </div>
                </div>
              </div>

              {/* SECTION 5: DECLARATIONS / REVIEWS */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Interviewer Declaration */}
                  <div className="space-y-4">
                    <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase border-b border-slate-100 pb-1">Interviewer Declaration</h4>
                    <FormField label="Selected / Rejected / Hold:">
                      <FormSelect
                        value={formData.interviewerStatus}
                        onChange={(e) => handleChange('interviewerStatus', e.target.value)}
                        options={[{ value: 'Selected', label: 'Selected' }, { value: 'Rejected', label: 'Rejected' }, { value: 'Hold', label: 'Hold' }]}
                      />
                    </FormField>
                    <div className="pt-2 border-t border-dashed border-slate-200">
                      <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">Signature with Date</div>
                      <FormInput type="date" value={formData.interviewerSignatureDate} onChange={(e) => handleChange('interviewerSignatureDate', e.target.value)} />
                    </div>
                  </div>

                  {/* HR Final Review */}
                  <div className="space-y-4 border-l md:pl-8 border-slate-100">
                    <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase border-b border-slate-100 pb-1">HR Final Review (Internal)</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <FormField label="Status:">
                        <FormSelect
                          value={formData.hrReviewStatus}
                          onChange={(e) => handleChange('hrReviewStatus', e.target.value)}
                          options={[{ value: 'Selected', label: 'Selected' }, { value: 'Rejected', label: 'Rejected' }, { value: 'Hold', label: 'Hold' }]}
                        />
                      </FormField>
                      <FormField label="HR Name:">
                        <FormInput value={formData.hrName} onChange={(e) => handleChange('hrName', e.target.value)} placeholder="Name" />
                      </FormField>
                    </div>
                    <FormField label="HR Remarks:">
                      <FormTextarea rows={2} value={formData.hrRemarks} onChange={(e) => handleChange('hrRemarks', e.target.value)} />
                    </FormField>
                    <div className="pt-2 border-t border-dashed border-slate-200">
                      <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">HR Signature with Date</div>
                      <FormInput type="date" value={formData.hrSignatureDate} onChange={(e) => handleChange('hrSignatureDate', e.target.value)} />
                    </div>
                  </div>

                  {/* Final Decision HOD */}
                  <div className="space-y-4 border-l md:pl-8 border-slate-100">
                    <h4 className="text-[11px] font-bold text-[#0d3c68] uppercase border-b border-slate-100 pb-1">Final Decision HOD</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <FormField label="Decision:">
                        <FormSelect
                          value={formData.hodFinalStatus}
                          onChange={(e) => handleChange('hodFinalStatus', e.target.value)}
                          options={[{ value: 'Selected', label: 'Selected' }, { value: 'Rejected', label: 'Rejected' }, { value: 'Hold', label: 'Hold' }]}
                        />
                      </FormField>
                      <FormField label="HOD Name:">
                        <FormInput value={formData.hodName} onChange={(e) => handleChange('hodName', e.target.value)} placeholder="Name" />
                      </FormField>
                    </div>
                    <FormField label="Reviewed By (HOD):">
                      <FormInput value={formData.reviewedByHOD} onChange={(e) => handleChange('reviewedByHOD', e.target.value)} />
                    </FormField>
                    <div className="pt-2 border-t border-dashed border-slate-200">
                      <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">HOD Signature with Date</div>
                      <FormInput type="date" value={formData.hodSignatureDate} onChange={(e) => handleChange('hodSignatureDate', e.target.value)} />
                    </div>
                  </div>
                </div>
              </div>

              {/* FORM FOOTER */}
              <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-50/50 -mx-4 -mb-4 px-5 py-3 border-t border-slate-100 mt-6">
                <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic max-w-lg">
                  I confirm that this evaluation represents an unbiased and accurate assessment of the candidate based on Design House competency standards.
                </p>

                <div className="flex items-center gap-2 mt-2 sm:mt-0">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="group flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all rounded-[2px]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-45" />
                    RESET FORM
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-8 py-2 text-xs font-bold bg-[#0d3c68] text-white hover:bg-[#0a2e50] shadow-md hover:shadow-lg transition-all rounded-[2px] tracking-wide"
                  >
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
        <div className="section-card no-print">
          <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
              <FileText className="h-4 w-4 text-[#0d3c68]" />
              Evaluation Records
            </h2>
          </div>

          <div className="p-0 border-t-0">
            <div className="toolbar px-5 py-3 bg-slate-50/30 flex items-center justify-between border-b border-slate-100">
              <div className="search-input flex-1 max-w-sm">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400"
                  placeholder="Search candidates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Showing {filteredEvaluations.length} of {evaluations.length} records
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
                { key: 'candidateName', label: 'Candidate Name', width: '180px' },
                { key: 'position', label: 'Position', width: '130px' },
                { key: 'contactNo', label: 'Phone Number', width: '120px' },
                {
                  key: 'emailId',
                  label: 'Email',
                  width: '200px',
                  render: (val: any) => (
                    <a href={`mailto:${val}`} className="text-[#0d3c68] hover:underline transition-all block truncate">
                      {val}
                    </a>
                  )
                },
                { key: 'department', label: 'Department', width: '120px' },
                {
                  key: 'interviewDate',
                  label: 'Interview Date',
                  width: '120px',
                  render: (val: any) => (
                    <span className="text-slate-600 font-medium">
                      {val ? new Date(val).toLocaleDateString() : 'N/A'}
                    </span>
                  )
                },
                {
                  key: 'status',
                  label: 'Status',
                  width: '100px',
                  align: 'center',
                  render: (val: any, row: any) => (
                    <div className="relative inline-block">
                      <select
                        value={val}
                        className={cn(
                          "appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                          val === 'active'
                            ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                            : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                        )}
                        onChange={(e) => handleStatusChange(row._id, e.target.value)}
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                      <ChevronDown
                        size={10}
                        className={cn(
                          "absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none",
                          val === 'active' ? "text-green-700" : "text-red-700"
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
              data={filteredEvaluations}
              onEdit={handleEdit}
              onDelete={(row) => handleDelete(row._id)}
              onView={(row) => onView(row._id)}
              loading={loading}
            />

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
            `}</style>
          </div>
        </div>
      )}
    </div>
  );
}
