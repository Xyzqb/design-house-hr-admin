import { COMPANY_NAME } from '@/utils/constants';
import { Heart, Shield, Code } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-200 bg-white transition-all duration-300 no-print">
      <div className="px-6 md:px-10 py-2 flex flex-col md:flex-row items-center justify-center">
        {/* COPYRIGHT */}
        <p className="text-xs md:text-sm font-semibold text-slate-500">
          © {currentYear}{' '}
          <span className="text-[#0d3c68] font-bold uppercase tracking-tight italic">{COMPANY_NAME}</span>
          <span className="ml-1">
            · All rights reserved
          </span>
        </p>
      </div>
    </footer>
  );
}