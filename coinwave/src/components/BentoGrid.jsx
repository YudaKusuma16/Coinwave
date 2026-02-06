import React from 'react';
import { twMerge } from 'tailwind-merge';

export const BentoGrid = ({ children, className }) => {
    return (
        <div
            className={twMerge(
                'grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(180px,auto)]',
                className
            )}
        >
            {children}
        </div>
    );
};
