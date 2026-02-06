import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const GlassCard = ({ children, className, onClick }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.01 }}
            className={twMerge(
                'glass-card p-6 rounded-2xl text-white transition-all duration-300',
                className
            )}
            onClick={onClick}
        >
            {children}
        </motion.div>
    );
};
