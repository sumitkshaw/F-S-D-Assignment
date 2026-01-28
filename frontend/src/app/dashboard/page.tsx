'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { claimsApi } from '@/lib/api';
import { Claim, ClaimStatistics } from '@/lib/types';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { PageLoader, DealCardSkeleton } from '@/components/ui/Skeleton';

const statusColors = {
    pending: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    approved: 'bg-accent-green/20 text-accent-green border-accent-green/30',
    rejected: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const statusIcons = {
    pending: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    ),
    approved: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
    ),
    rejected: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
    ),
};

export default function DashboardPage() {
    const { user, isAuthenticated, isLoading: authLoading } = useAuth();
    const router = useRouter();

    const [claims, setClaims] = useState<Claim[]>([]);
    const [statistics, setStatistics] = useState<ClaimStatistics>({
        total: 0,
        pending: 0,
        approved: 0,
        rejected: 0,
    });
    const [isLoading, setIsLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState<string>('all');

    useEffect(() => {
        if (!authLoading && !isAuthenticated) {
            router.push('/login');
        }
    }, [authLoading, isAuthenticated, router]);

    useEffect(() => {
        const fetchClaims = async () => {
            if (!isAuthenticated) return;

            setIsLoading(true);
            try {
                const params: Record<string, string | number> = { limit: 50 };
                if (statusFilter !== 'all') {
                    params.status = statusFilter;
                }

                const response = await claimsApi.getUserClaims(params);
                if (response.data.success) {
                    setClaims(response.data.claims);
                    setStatistics(response.data.statistics);
                }
            } catch (error) {
                console.error('Failed to fetch claims:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchClaims();
    }, [isAuthenticated, statusFilter]);

    if (authLoading) {
        return <PageLoader />;
    }

    if (!isAuthenticated || !user) {
        return null;
    }

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    className="mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">
                        Welcome back, <span className="gradient-text">{user.name}</span>
                    </h1>
                    <p className="text-muted-foreground">
                        Manage your claimed deals and track their status.
                    </p>
                </motion.div>

                {/* Profile Card & Stats */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
                    {/* Profile */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <Card className="p-6 h-full" glow>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-2xl font-bold">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold text-foreground">{user.name}</h2>
                                    <p className="text-sm text-muted-foreground">{user.email}</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                {user.companyName && (
                                    <div className="flex items-center gap-3 text-sm">
                                        <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                        <span className="text-muted-foreground">{user.companyName}</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-3 text-sm">
                                    <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <span className="text-muted-foreground">
                                        Member since {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    {user.isVerified ? (
                                        <>
                                            <svg className="w-4 h-4 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-accent-green">Verified Account</span>
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-amber-400">Unverified - Some deals are restricted</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </Card>
                    </motion.div>

                    {/* Stats Cards */}
                    <motion.div
                        className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        {[
                            { label: 'Total Claims', value: statistics.total, color: 'primary' },
                            { label: 'Pending', value: statistics.pending, color: 'amber' },
                            { label: 'Approved', value: statistics.approved, color: 'green' },
                            { label: 'Rejected', value: statistics.rejected, color: 'red' },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                className="bg-card border border-border/50 rounded-2xl p-5 text-center"
                                whileHover={{ y: -4, scale: 1.02 }}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 + index * 0.1 }}
                            >
                                <p className={`text-3xl font-bold mb-1 ${stat.color === 'primary' ? 'text-primary' :
                                        stat.color === 'amber' ? 'text-amber-400' :
                                            stat.color === 'green' ? 'text-accent-green' :
                                                'text-red-400'
                                    }`}>
                                    {stat.value}
                                </p>
                                <p className="text-sm text-muted-foreground">{stat.label}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Claims Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <h2 className="text-2xl font-bold">Your Claimed Deals</h2>

                        {/* Status Filter */}
                        <div className="flex gap-2">
                            {['all', 'pending', 'approved', 'rejected'].map((status) => (
                                <motion.button
                                    key={status}
                                    onClick={() => setStatusFilter(status)}
                                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${statusFilter === status
                                            ? status === 'all'
                                                ? 'bg-primary/20 text-primary border border-primary/30'
                                                : statusColors[status as keyof typeof statusColors]
                                            : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                                        }`}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    {status.charAt(0).toUpperCase() + status.slice(1)}
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Claims List */}
                    <AnimatePresence mode="wait">
                        {isLoading ? (
                            <motion.div
                                key="loading"
                                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                {[1, 2, 3, 4].map((i) => (
                                    <DealCardSkeleton key={i} />
                                ))}
                            </motion.div>
                        ) : claims.length === 0 ? (
                            <motion.div
                                key="empty"
                                className="text-center py-16"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-card flex items-center justify-center">
                                    <svg
                                        className="w-12 h-12 text-muted-foreground"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1.5}
                                            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                                        />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold mb-2 text-foreground">
                                    {statusFilter === 'all' ? 'No claims yet' : `No ${statusFilter} claims`}
                                </h3>
                                <p className="text-muted-foreground mb-6">
                                    {statusFilter === 'all'
                                        ? 'Start exploring deals and claim your first benefit!'
                                        : 'Try selecting a different filter.'}
                                </p>
                                <Link href="/deals">
                                    <Button variant="primary">Browse Deals</Button>
                                </Link>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="claims"
                                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                {claims.map((claim, index) => (
                                    <motion.div
                                        key={claim._id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <Link href={`/deals/${claim.deal._id}`}>
                                            <Card className="p-6 cursor-pointer" tilt>
                                                <div className="flex items-start gap-4">
                                                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                                                        {claim.deal.partner?.logo ? (
                                                            <img
                                                                src={claim.deal.partner.logo}
                                                                alt={claim.deal.partner.name}
                                                                className="w-8 h-8 object-contain"
                                                            />
                                                        ) : (
                                                            <span className="text-lg font-bold text-primary">
                                                                {claim.deal.partner?.name?.charAt(0) || 'D'}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusColors[claim.status]}`}>
                                                                {statusIcons[claim.status]}
                                                                {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                                                            </span>
                                                        </div>
                                                        <h3 className="font-semibold text-foreground mb-1 line-clamp-1">
                                                            {claim.deal.title}
                                                        </h3>
                                                        <p className="text-sm text-muted-foreground mb-2">
                                                            {claim.deal.partner?.name}
                                                        </p>
                                                        <p className="text-xs text-muted-foreground">
                                                            Claimed on {new Date(claim.claimedAt).toLocaleDateString('en-US', {
                                                                month: 'short',
                                                                day: 'numeric',
                                                                year: 'numeric',
                                                            })}
                                                        </p>
                                                    </div>
                                                </div>
                                            </Card>
                                        </Link>
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}
