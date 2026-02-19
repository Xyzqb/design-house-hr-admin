import { useState } from 'react';
import { ClipboardList, Save, RotateCcw, Plus, Search, FileText } from 'lucide-react';
import { FormField, FormInput, FormSelect, FormTextarea, FormRadioGroup } from '@/components/common/FormComponents';
import { PageHeader } from '@/components/common/PageHeader';
import { DEPARTMENTS } from '@/utils/constants';
import { showSuccessAlert } from '@/utils/alerts';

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

export function Step1ApplicationForm() {
  return (
    <div className="page-container bg-slate-50/50 min-h-full pb-10">
      <PageHeader title="APPLICATION FORM" />

      <div className="section-card p-10 text-center">
        <div className="max-w-md mx-auto space-y-4">
          <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
            <ClipboardList className="h-8 w-8 text-[#0d3c68]" />
          </div>
          <h2 className="text-xl font-bold text-[#0d3c68]">Application Form Data Moved</h2>
          <p className="text-slate-500 text-sm">
            The application form fields have been integrated into the Interview Evaluation process.
            Please use the <strong>Interview Evaluation</strong> page to manage candidate evaluations.
          </p>
        </div>
      </div>
    </div>
  );
}