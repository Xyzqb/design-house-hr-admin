import { COMPANY_NAME } from '@/utils/constants';

interface ProfessionalHeaderProps {
    title: string;
}

export function ProfessionalHeader({ title }: ProfessionalHeaderProps) {
    return (
        <div className="w-full mb-4">
            {/* Visual Header from Banner Image */}
            <div className="w-full border border-slate-200 overflow-hidden shadow-sm no-print">
                <img src="/newheader.png" alt="Design House Header" className="w-full h-auto object-contain" />
            </div>

            {/* Print-only Banner Image */}
            <div className="hidden print:block w-full mb-6 text-center">
                <img src="/newheader.png" alt="Design House Header" className="w-full h-auto" />
            </div>

            {/* Main Title Section */}
            <div className="mt-4 flex justify-between items-center border-b-[2px] border-[#0d3c68] pb-1">
                <h1 className="text-[#0d3c68] text-xl font-extrabold uppercase tracking-tight">
                    {title}
                </h1>
                <span className="text-[11px] text-gray-500 font-bold tracking-tight">
                    (Filled by Recruitment Division)
                </span>
            </div>
        </div>
    );
}
