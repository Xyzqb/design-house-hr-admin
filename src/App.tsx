import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Auth Pages
import LoginPage from "./pages/auth/LoginPage";
import { OtpVerificationPage } from "./pages/auth/OtpVerificationPage";

// Layout
import { AdminLayout } from "./layouts/AdminLayout";

// Dashboard
import { DashboardPage } from "./pages/dashboard/DashboardPage";

// Hiring Steps
import { Step1ApplicationForm } from "./pages/hiring/Step1ApplicationForm";
import { Step2InterviewEvaluation } from "./pages/hiring/Step2InterviewEvaluation";
import InterviewEvaluationPrint from "./pages/hiring/InterviewEvaluationPrint";
import { Step3SelectionApproval } from "./pages/hiring/Step3SelectionApproval";
import SelectionApprovalPrint from "./pages/hiring/SelectionApprovalPrint";
import NominationFormPrint from "./pages/hiring/NominationFormPrint";
import { Step4CTCBreakup } from "./pages/hiring/Step4CTCBreakup";
import { Step7DocumentChecklist } from "./pages/hiring/Step7DocumentChecklist";
import DocumentChecklistPrint from "./pages/hiring/DocumentChecklistPrint";
import { Step8BGVRequest } from "./pages/hiring/Step8BGVRequest";
import BGVPrint from "./pages/hiring/BGVPrint";
import PerformanceEvaluationPrint from './pages/hiring/Performanceevaluationprint';
import CTCBreakupPrint from './pages/hiring/Ctcbreakupprint';

import { Step5LOI } from "./pages/hiring/Step5LOI";
import { LOIPrint } from "./pages/hiring/LOIPrint";
import JoiningFormPrint from "./pages/hiring/JoiningFormPrint";
import OfferLetterPrint from "./pages/hiring/OfferLetterPrint";
import {
  Step14NDA,
  Step17AppointmentLetter,
  Step20InductionForm,
  Step21TeamIntroduction,
} from "./pages/hiring/GenericStepPage";
import { Step6JoiningConfirmation } from "./pages/hiring/Step6JoiningConfirmation";
import { Step9EmployeeJoiningForm } from "./pages/hiring/Step9EmployeeJoiningForm";
import { Step10NominationForm } from "./pages/hiring/Step10NominationForm";
import Step11BankDetails from "./pages/hiring/Step11BankDetails";
import BankDetailsPrint from "./pages/hiring/BankDetailsPrint";
import Step12EmergencyContact from "./pages/hiring/Step12EmergencyContact";
import { EmergencyContactPrint } from "./pages/hiring/EmergencyContactPrint";
import Step13OfferLetter from "./pages/hiring/Step13OfferLetter";
import { Step15ITPolicy } from "./pages/hiring/Step15ITPolicy";
import ITPolicyPrint from "./pages/hiring/ITPolicyPrint";
import { Step16CodeOfConduct } from "./pages/hiring/Step16CodeOfConduct";
import CodeOfConductPrint from "./pages/hiring/CodeOfConductPrint";
import { Step18ITAssets } from "./pages/hiring/Step18ITAssets";
import ITAssetsPrint from "./pages/hiring/ITAssetsPrint";
import { Step19SMEngagement } from "./pages/hiring/Step19SMEngagement";
import SMEngagementPrint from "./pages/hiring/SMEngagementPrint";
import { Step22ProbationReview } from "./pages/hiring/Step22ProbationReview";
import ProbationReviewPrint from "./pages/hiring/ProbationReviewPrint";
import { Step23PerformanceEvaluation } from "./pages/hiring/Step23PerformanceEvaluation";
import { Step21TeamIntro } from './pages/hiring/Step21teamintro';
import TeamIntroPrint from './pages/hiring/Teamintroprint';


// Employees
import { EmployeeListPage } from "./pages/employees/EmployeeListPage";

// Settings
import { ManageAdminUsers } from "./pages/settings/ManageAdminUsers";

// Developer
import { SideBarList } from "./pages/developer/SideBarList";
import { UserRole } from "./pages/developer/UserRole";

// Not Found
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/verify-otp" element={<OtpVerificationPage />} />

          {/* Protected Admin Routes */}
          <Route element={<AdminLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />

            {/* Hiring Process Steps */}
            <Route path="/hiring/step-1" element={<Step1ApplicationForm />} />
            <Route path="/hiring/step-2" element={<Step2InterviewEvaluation />} />
            <Route path="/hiring/step-2/view/:id" element={<InterviewEvaluationPrint />} />
            <Route path="/hiring/step-3" element={<Step3SelectionApproval />} />
            <Route path="/hiring/step-3/view/:id" element={<SelectionApprovalPrint />} />
            <Route path="/hiring/step-10/view/:id" element={<NominationFormPrint />} />
            <Route path="/hiring/step-4" element={<Step4CTCBreakup />} />
            <Route path="/hiring/step-5" element={<Step5LOI />} />
            <Route path="/hiring/step-5/view/:id" element={<LOIPrint />} />
            <Route path="/hiring/step-6" element={<Step6JoiningConfirmation />} />
            <Route path="/hiring/step-7" element={<Step7DocumentChecklist />} />
            <Route path="/hiring/step-7/view/:id" element={<DocumentChecklistPrint />} />
            <Route path="/hiring/step-8" element={<Step8BGVRequest />} />
            <Route path="/hiring/step-8/view/:id" element={<BGVPrint />} />

            <Route path="/hiring/step-9" element={<Step9EmployeeJoiningForm />} />
            <Route path="/hiring/step-9/view/:id" element={<JoiningFormPrint />} />
            <Route path="/hiring/step-10" element={<Step10NominationForm />} />
            <Route path="/hiring/step-11" element={<Step11BankDetails />} />
            <Route path="/hiring/step-11/view/:id" element={<BankDetailsPrint />} />
            <Route path="/hiring/step-12" element={<Step12EmergencyContact />} />
            <Route path="/hiring/step-12/view/:id" element={<EmergencyContactPrint />} />
            <Route path="/hiring/step-13" element={<Step13OfferLetter />} />
            <Route path="/hiring/step-13/view/:id" element={<OfferLetterPrint />} />
            <Route path="/hiring/step-14" element={<Step14NDA />} />
            <Route path="/hiring/step-15" element={<Step15ITPolicy />} />
            <Route path="/hiring/step-15/view/:id" element={<ITPolicyPrint />} />
            <Route path="/hiring/step-16" element={<Step16CodeOfConduct />} />
            <Route path="/hiring/step-16/view/:id" element={<CodeOfConductPrint />} />
            <Route path="/hiring/step-17" element={<Step17AppointmentLetter />} />
            <Route path="/hiring/step-18" element={<Step18ITAssets />} />
            <Route path="/hiring/step-18/view/:id" element={<ITAssetsPrint />} />
            <Route path="/hiring/step-19" element={<Step19SMEngagement />} />
            <Route path="/hiring/step-19/view/:id" element={<SMEngagementPrint />} />
            <Route path="/hiring/step-20" element={<Step20InductionForm />} />
            <Route path="/hiring/step-21" element={<Step21TeamIntroduction />} />
            <Route path="/hiring/step-22" element={<Step22ProbationReview />} />
            <Route path="/hiring/step-22/view/:id" element={<ProbationReviewPrint />} />
            <Route path="/hiring/step-23" element={<Step23PerformanceEvaluation />} />
            <Route path="/performance-evaluation/print/:id" element={<PerformanceEvaluationPrint />} />
            <Route path="/ctc-breakup/print" element={<CTCBreakupPrint />} />
            <Route path="/hiring/step-21" element={<Step21TeamIntro />} />
            <Route path="/hiring/step-21/print" element={<TeamIntroPrint />} />

            {/* Employee Management */}
            <Route path="/employees" element={<EmployeeListPage />} />

            {/* Settings */}
            <Route path="/settings/manage-users/add-crewcam-users" element={<ManageAdminUsers />} />

            {/* Developer */}
            <Route path="/developer/sidebar-list" element={<SideBarList />} />
            <Route path="/developer/user-role" element={<UserRole />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
