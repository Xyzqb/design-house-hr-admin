import {
    LayoutDashboard,
    Briefcase,
    Users,
    FileText,
    CheckSquare,
    Calculator,
    FileSignature,
    UserCheck,
    ClipboardList,
    Shield,
    UserPlus,
    Users2,
    CreditCard,
    Phone,
    Mail,
    Lock,
    Monitor,
    BookOpen,
    Award,
    Laptop,
    Handshake,
    GraduationCap,
    ClipboardCheck,
    TrendingUp,
    Building2,
    Calendar,
    MessageSquare,
    MapPin,
    BarChart3,
    AlertCircle,
    LogOut,
    Target,
    Wallet,
    FolderOpen,
    Code,
    LayoutList
} from 'lucide-react';
import { HIRING_STEPS } from '@/utils/constants';

export const menuItems = [
    {
        type: "item",
        label: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        type: "heading",
        label: "ATTENDANCE SECTION",
    },
    {
        type: "dropdown",
        label: "Attendance Section",
        icon: Calendar,
        children: [
            {
                label: "Add HR Attendance",
                path: "/attendance/add-hr-attendance",
            },
            {
                label: "All Crewcam Leave",
                path: "/attendance/all-crewcam-leave",
            },
            {
                label: "Add Employee Out-In",
                path: "/attendance/add-employee-out-in",
            },
            {
                label: "Employee Leave Statistics",
                path: "/attendance/employee-leave-statistics",
            },
            {
                label: "Add Employee Leave",
                path: "/attendance/add-employee-leave",
            },
            {
                label: "Monthly Attendance",
                path: "/attendance/monthly-attendance",
            },
            {
                label: "Individual Attendance",
                path: "/attendance/individual-attendance",
            },
            {
                label: "Today Attendance",
                path: "/attendance/today-attendance",
            },
            {
                label: "Leave Credit",
                path: "/attendance/leave-credit",
            },
            {
                label: "To Do List",
                path: "/attendance/to-do-list",
            },
        ],
    },
    {
        type: "dropdown",
        label: "Meeting Section",
        icon: Users2,
        children: [
            {
                label: "Add Meeting",
                path: "/meeting/add-meeting",
            },
            {
                label: "Scheduled Meeting",
                path: "/meeting/scheduled-meeting",
            },
            {
                label: "Completed Meeting",
                path: "/meeting/completed-meeting",
            },
            {
                label: "Meeting MoM",
                path: "/meeting/meeting-mom",
            },
        ],
    },
    {
        type: "dropdown",
        label: "Communications",
        icon: MessageSquare,
        children: [
            {
                label: "Add HR Notification",
                path: "/communications/add-hr-notification",
            },
            {
                label: "Add Daily Quotes",
                path: "/communications/add-daily-quotes",
            },
            {
                label: "Employee Queries",
                path: "/communications/employee-queries",
            },
            {
                label: "Employee Chat",
                path: "/communications/employee-chat",
            },
        ],
    },
    {
        type: "item",
        label: "Employee Live Tracking",
        path: "/employee-live-tracking",
        icon: MapPin,
    },
    {
        type: "item",
        label: "JRF Statistics",
        path: "/jrf-statistics",
        icon: BarChart3,
    },
    {
        type: "heading",
        label: "HR & ADMIN DEPARTMENT",
    },
    {
        type: "dropdown",
        label: "Employee Informations",
        icon: Users,
        children: [
            {
                label: "Current Employee List",
                path: "/employee-informations/current-employee-list",
            },
            {
                label: "Ex-Employees",
                path: "/employee-informations/ex-employees",
            },
            {
                label: "Imprest Account",
                path: "/employee-informations/imprest-account",
            },
        ],
    },
    {
        type: "dropdown",
        label: "Legal Compliances",
        icon: FileSignature,
        children: [
            {
                label: "Provident Funds",
                path: "/legal-compliances/provident-funds",
            },
            {
                label: "Employees State Insurance",
                path: "/legal-compliances/employees-state-insurance",
            },
            {
                label: "Employee Gratuity",
                path: "/legal-compliances/employee-gratuity",
            },
            {
                label: "TDS Deduction",
                path: "/legal-compliances/tds-deduction",
            },
            {
                label: "Salary Deduction",
                path: "/legal-compliances/salary-deduction",
            },
        ],
    },
    {
        type: "dropdown",
        label: "Disciplinary Actions",
        icon: AlertCircle,
        children: [
            {
                label: "Written Warning/Memo",
                path: "/disciplinary-actions/written-warning-memo",
            },
            {
                label: "Suspension",
                path: "/disciplinary-actions/suspension",
            },
            {
                label: "Demotion",
                path: "/disciplinary-actions/demotion",
            },
            {
                label: "Termination",
                path: "/disciplinary-actions/termination",
            },
            {
                label: "Legal Action",
                path: "/disciplinary-actions/legal-action",
            },
        ],
    },
    {
        type: "dropdown",
        label: "Exit Formalities",
        icon: LogOut,
        children: [
            {
                label: "Exit Interview",
                path: "/exit-formalities/exit-interview",
            },
            {
                label: "No Dues Formalities",
                path: "/exit-formalities/no-dues-formalities",
            },
            {
                label: "Experience Letter",
                path: "/exit-formalities/experience-letter",
            },
        ],
    },
    {
        type: "dropdown",
        label: "PMS System",
        icon: Target,
        children: [
            {
                label: "Self Appraisal",
                path: "/pms-system/self-appraisal",
            },
            {
                label: "Appraisal By HOD",
                path: "/pms-system/appraisal-by-hod",
            },
            {
                label: "Appraisal By HR",
                path: "/pms-system/appraisal-by-hr",
            },
            {
                label: "Appraisal Statistics",
                path: "/pms-system/appraisal-statistics",
            },
        ],
    },
    {
        type: "dropdown",
        label: "Crewcam Employee",
        icon: Users,
        children: [
            {
                label: "Add Employee",
                path: "/crewcam-employee/add-employee",
            },
            {
                label: "Employee Active List",
                path: "/crewcam-employee/employee-active-list",
            },
            {
                label: "Employee Inactive List",
                path: "/crewcam-employee/employee-inactive-list",
            },
            {
                label: "Add Individual Target",
                path: "/crewcam-employee/add-individual-target",
            },
            {
                label: "Daily Statistics",
                path: "/crewcam-employee/daily-statistics",
            },
        ],
    },
    {
        type: "heading",
        label: "RECRUITMENT & SELECTION",
    },
    {
        type: "item",
        label: "Resume Bank",
        path: "/resume-bank",
        icon: FolderOpen,
    },
    {
        type: "dropdown",
        label: "Interview & Selection",
        icon: ClipboardCheck,
        children: [
            {
                label: "Interview Process",
                path: "/interview-selection/interview-process",
            },
            {
                label: "Selected Candidate",
                path: "/interview-selection/selected-candidate",
            },
            {
                label: "Short-listed Candidate",
                path: "/interview-selection/short-listed-candidate",
            },
            {
                label: "Rejected Candidate",
                path: "/interview-selection/rejected-candidate",
            },
        ],
    },
    {
        type: "heading",
        label: "HIRING PROCESS",
    },
    {
        type: "dropdown",
        label: "Hiring Process",
        icon: Briefcase,
        children: HIRING_STEPS.map(step => ({
            label: step.shortName,
            path: step.path,
        })),
    },
    {
        type: "heading",
        label: "ACCOUNT SECTION",
    },
    {
        type: "dropdown",
        label: "Accounts Department",
        icon: Wallet,
        children: [
            {
                label: "Reports",
                path: "/accounts-department/reports",
            },
            {
                label: "Salaries",
                path: "/accounts-department/salaries",
            },
            {
                label: "Payments",
                path: "/accounts-department/payments",
            },
            {
                label: "Ledger",
                path: "/accounts-department/ledger",
            },
        ],
    },
    {
        type: "dropdown",
        label: "Agreement Section",
        path: "/agreement-section",
        icon: FileSignature,
    },
    {
        type: "dropdown",
        label: "PYMT Obligation",
        icon: CreditCard,
        children: [
            {
                label: "Monthly Obligation",
                path: "/pymt-obligation/monthly-obligation",
            },
            {
                label: "Yearly Obligation",
                path: "/pymt-obligation/yearly-obligation",
            },
            {
                label: "Tax Obligations PYMT",
                path: "/pymt-obligation/tax-obligations-pymt",
            },
        ],
    },
    {
        type: "dropdown",
        label: "Add Obligations",
        icon: ClipboardList,
        children: [
            {
                label: "Monthly Obligations",
                path: "/add-obligations/monthly-obligations",
            },
            {
                label: "Yearly Obligations",
                path: "/add-obligations/yearly-obligations",
            },
            {
                label: "Tax Obligations",
                path: "/add-obligations/tax-obligations",
            },
        ],
    },
    {
        type: "item",
        label: "PYMT Obligations",
        path: "/pymt-obligations",
        icon: CreditCard,
    },
    {
        type: "heading",
        label: "DEVELOPER DEPARTMENT",
    },
    {
        type: "dropdown",
        label: "Developer Section",
        icon: Code,
        children: [
            {
                label: "Interview Section",
                path: "/developer-section/interview-section",
            },
        ],
    },
    {
        type: "heading",
        label: "SIDEBAR SECTION",
    },
    {
        type: "dropdown",
        label: "Sidebar Section",
        icon: LayoutList,
        children: [
            {
                label: "Side Bar List",
                path: "/developer/sidebar-list",
            },
            {
                label: "User Role",
                path: "/developer/user-role",
            },
        ],
    },
    {
        type: "heading",
        label: "ADMIN SECTION",
    },
    {
        type: "dropdown",
        label: "Manage Admin Users",
        icon: Shield,
        children: [
            {
                label: "Add Crewcam Users",
                path: "/settings/manage-users/add-crewcam-users",
            },
            {
                label: "Dashboard Setting",
                path: "/settings/manage-users/dashboard-setting",
            },
            {
                label: "Add Status",
                path: "/settings/manage-users/add-status",
            },
            {
                label: "Add leave Name",
                path: "/settings/manage-users/add-leave-name",
            },
            {
                label: "Add Nature of leave",
                path: "/settings/manage-users/add-nature-of-leave",
            },
            {
                label: "Add IT Inventory",
                path: "/settings/manage-users/add-it-inventory",
            },
            {
                label: "add stationary",
                path: "/settings/manage-users/add-stationary",
            },
            {
                label: "Create room",
                path: "/settings/manage-users/create-room",
            },
            {
                label: "Add Degree",
                path: "/settings/manage-users/add-degree",
            },
            {
                label: "Add Official Email",
                path: "/settings/manage-users/add-official-email",
            },
            {
                label: "Add Department",
                path: "/settings/manage-users/add-department",
            },
            {
                label: "Add Relaxation Rule",
                path: "/settings/manage-users/add-relaxation-rule",
            },
            {
                label: "Add Attendance Rule",
                path: "/settings/manage-users/add-attendance-rule",
            },
            {
                label: "Expense Head",
                path: "/settings/manage-users/expense-head",
            },
            {
                label: "Add Designation",
                path: "/settings/manage-users/add-designation",
            },
            {
                label: "Add Specialization",
                path: "/settings/manage-users/add-specialization",
            },
            {
                label: "Add Office Holiday",
                path: "/settings/manage-users/add-office-holiday",
            },
            {
                label: "Add Option Question",
                path: "/settings/manage-users/add-option-question",
            },
        ],
    },
];