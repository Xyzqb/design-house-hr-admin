import { ReactNode } from 'react';

interface PageHeaderProps {
    title: string;
    rightElement?: ReactNode;
}

export function PageHeader({ title, rightElement }: PageHeaderProps) {
    return (
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-2 border-[#0d3c68] pb-1 no-print">
            <h1 className="text-xl font-extrabold text-[#0d3c68] uppercase tracking-tight">
                {title}
            </h1>
            {rightElement && (
                <div className="flex items-center gap-3">
                    {rightElement}
                </div>
            )}
        </div>
    );
}
