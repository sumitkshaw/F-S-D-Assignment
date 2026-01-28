'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { forwardRef, ReactNode, useState } from 'react';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    magnetic?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            children,
            variant = 'primary',
            size = 'md',
            isLoading = false,
            magnetic = false,
            className = '',
            disabled,
            onMouseMove,
            onMouseLeave,
            ...props
        },
        ref
    ) => {
        const [position, setPosition] = useState({ x: 0, y: 0 });

        const baseStyles =
            'relative inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden';

        const variants = {
            primary:
                'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/30 focus:ring-primary',
            secondary:
                'bg-card text-foreground border border-border hover:bg-card-hover hover:border-primary/50 focus:ring-primary',
            outline:
                'bg-transparent text-primary border-2 border-primary hover:bg-primary/10 focus:ring-primary',
            ghost:
                'bg-transparent text-muted-foreground hover:text-foreground hover:bg-white/5 focus:ring-primary',
        };

        const sizes = {
            sm: 'px-4 py-2 text-sm gap-2',
            md: 'px-6 py-3 text-base gap-2',
            lg: 'px-8 py-4 text-lg gap-3',
        };

        const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
            if (!magnetic) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            setPosition({ x: x * 0.2, y: y * 0.2 });
            onMouseMove?.(e);
        };

        const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
            setPosition({ x: 0, y: 0 });
            onMouseLeave?.(e);
        };

        return (
            <motion.button
                ref={ref}
                className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
                disabled={disabled || isLoading}
                whileHover={{ scale: disabled ? 1 : 1.02 }}
                whileTap={{ scale: disabled ? 1 : 0.98 }}
                animate={magnetic ? { x: position.x, y: position.y } : undefined}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                {...props}
            >
                {/* Shimmer effect on hover */}
                <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
                    initial={false}
                    whileHover={{ translateX: '100%' }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                />

                {/* Content */}
                <span className="relative z-10 flex items-center gap-2">
                    {isLoading ? (
                        <>
                            <motion.svg
                                className="w-5 h-5"
                                viewBox="0 0 24 24"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                    fill="none"
                                />
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                />
                            </motion.svg>
                            <span>Loading...</span>
                        </>
                    ) : (
                        children
                    )}
                </span>
            </motion.button>
        );
    }
);

Button.displayName = 'Button';

export default Button;
