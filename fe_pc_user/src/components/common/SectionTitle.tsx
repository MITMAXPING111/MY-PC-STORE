import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import clsx from 'clsx';

interface SectionTitleProps {
    title: string;
    viewAllLink?: string;
    className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
    title,
    viewAllLink,
    className,
}) => {
    return (
        <div className={clsx('flex items-center justify-between mb-4', className)}>
            <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
            {viewAllLink && (
                <Link to={viewAllLink} className="text-red-500 text-sm font-medium hover:text-red-600 flex items-center gap-1">
                    Xem tất cả <ChevronRight className="w-4 h-4" />
                </Link>
            )}
        </div>
    );
};
