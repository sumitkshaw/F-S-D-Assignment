'use client';

import { motion } from 'framer-motion';

interface SkeletonProps {
    className?: string;
    variant?: 'text' | 'circular' | 'rectangular';
    width?: string | number;
    height?: string | number;
}

export function Skeleton({
    className = '',
    variant = 'rectangular',
    width,
    height,
}: SkeletonProps) {
    const baseStyles = 'skeleton bg-card';

    const variants = {
        text: 'rounded-md h-4',
        circular: 'rounded-full',
        rectangular: 'rounded-xl',
    };

    return (
        <motion.div
            className={`${baseStyles} ${variants[variant]} ${className}`}
            style={{ width, height }}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
        />
    );
}

// Deal Card Skeleton
export function DealCardSkeleton() {
    return (
        <div className="bg-card rounded-2xl p-6 border border-border/50">
            <div className="flex items-start gap-4 mb-4">
                <Skeleton variant="circular" width={48} height={48} />
                <div className="flex-1">
                    <Skeleton variant="text" className="w-3/4 mb-2" height={20} />
                    <Skeleton variant="text" className="w-1/2" height={16} />
                </div>
            </div>
            <Skeleton variant="text" className="w-full mb-2" />
            <Skeleton variant="text" className="w-4/5 mb-4" />
            <div className="flex gap-2">
                <Skeleton variant="rectangular" width={80} height={28} />
                <Skeleton variant="rectangular" width={60} height={28} />
            </div>
        </div>
    );
}

// Profile Skeleton
export function ProfileSkeleton() {
    return (
        <div className="flex items-center gap-4">
            <Skeleton variant="circular" width={64} height={64} />
            <div>
                <Skeleton variant="text" width={150} height={24} className="mb-2" />
                <Skeleton variant="text" width={200} height={16} />
            </div>
        </div>
    );
}

// Full page loading
export function PageLoader() {
    return (
        <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
            <div className="flex flex-col items-center gap-4">
                <motion.div
                    className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                <motion.p
                    className="text-muted-foreground"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    Loading...
                </motion.p>
            </div>
        </div>
    );
}

export default Skeleton;
