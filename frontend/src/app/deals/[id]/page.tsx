'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { dealsApi, claimsApi } from '@/lib/api';
import { Deal } from '@/lib/types';
import { useAuth } from '@/contexts/AuthContext';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { PageLoader } from '@/components/ui/Skeleton';

export default function DealDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const { user, isAuthenticated, isLoading: authLoading } = useAuth();

    const [deal, setDeal] = useState<Deal | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isClaiming, setIsClaiming] = useState(false);
    const [hasClaimed, setHasClaimed] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [error, setError] = useState('');

    const dealId = params.id as string;

    useEffect(() => {
        const fetchDeal = async () => {
            try {
                const response = await dealsApi.getById(dealId);
                if (response.data.success) {
                    setDeal(response.data.deal);
                }
            } catch {
                setError('Deal not found');
            } finally {
                setIsLoading(false);
            }
        };

        if (dealId) {
            fetchDeal();
        }
    }, [dealId]);

    // Check if user has already claimed
    useEffect(() => {
        const checkClaim = async () => {
            if (!isAuthenticated || !dealId) return;
            try {
                const response = await claimsApi.checkClaim(dealId);
                if (response.data.success && response.data.claimed) {
                    setHasClaimed(true);
                }
            } catch (error) {
                console.error('Failed to check claim status:', error);
            }
        };

        checkClaim();
    }, [isAuthenticated, dealId]);

    const handleClaim = async () => {
        if (!isAuthenticated) {
            router.push('/login');
            return;
        }

        if (deal?.accessLevel === 'verified' && !user?.isVerified) {
            setError('This deal requires account verification. Please verify your account to claim.');
            return;
        }

        setIsClaiming(true);
        setError('');

        try {
            const response = await claimsApi.claim(dealId);
            if (response.data.success) {
                setHasClaimed(true);
                setShowSuccessModal(true);
            }
        } catch (err: unknown) {
            if (typeof err === 'object' && err !== null && 'response' in err) {
                const axiosError = err as { response?: { data?: { message?: string } } };
                setError(axiosError.response?.data?.message || 'Failed to claim deal. Please try again.');
            } else {
                setError('Failed to claim deal. Please try again.');
            }
        } finally {
            setIsClaiming(false);
        }
    };

    if (isLoading || authLoading) {
        return <PageLoader />;
    }

    if (error && !deal) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">{error}</h1>
                    <Link href="/deals">
                        <Button variant="primary">Back to Deals</Button>
                    </Link>
                </div>
            </div>
        );
    }

    if (!deal) return null;

    const isLocked = deal.accessLevel === 'verified';
    const canClaim = isAuthenticated && (!isLocked || user?.isVerified) && !hasClaimed;

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Back button */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-8"
                >
                    <Link href="/deals" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Deals
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Card className="p-8 md:p-12" glow>
                        {/* Featured badge */}
                        {deal.featured && (
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent-cyan rounded-t-2xl" />
                        )}

                        {/* Header */}
                        <div className="flex flex-col md:flex-row md:items-start gap-6 mb-8">
                            <motion.div
                                className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0"
                                whileHover={{ scale: 1.05, rotate: 5 }}
                            >
                                {deal.partner.logo ? (
                                    <img
                                        src={deal.partner.logo}
                                        alt={deal.partner.name}
                                        className="w-12 h-12 object-contain"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = '/placeholder-logo.svg';
                                        }}
                                    />
                                ) : (
                                    <span className="text-3xl font-bold text-primary">
                                        {deal.partner.name.charAt(0)}
                                    </span>
                                )}
                            </motion.div>

                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-muted-foreground">{deal.partner.name}</span>
                                    {isLocked && (
                                        <span className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 text-xs">
                                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                                <path
                                                    fillRule="evenodd"
                                                    d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                            Verified Only
                                        </span>
                                    )}
                                </div>
                                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                                    {deal.title}
                                </h1>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium">
                                        {deal.discount}
                                    </span>
                                    {deal.value && (
                                        <span className="px-4 py-1.5 bg-accent-green/10 text-accent-green rounded-full text-sm font-medium">
                                            Value: {deal.value}
                                        </span>
                                    )}
                                    <span className="px-4 py-1.5 bg-white/5 text-muted-foreground rounded-full text-sm">
                                        {deal.category}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mb-8">
                            <h2 className="text-lg font-semibold text-foreground mb-3">About This Deal</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                {deal.longDescription || deal.description}
                            </p>
                        </div>

                        {/* Partner Info */}
                        {deal.partner.description && (
                            <div className="mb-8 p-6 bg-white/5 rounded-xl border border-border/50">
                                <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                                    <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                    About {deal.partner.name}
                                </h3>
                                <p className="text-sm text-muted-foreground">{deal.partner.description}</p>
                                {deal.partner.website && (
                                    <a
                                        href={deal.partner.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 mt-3 text-sm text-primary hover:underline"
                                    >
                                        Visit Website
                                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                )}
                            </div>
                        )}

                        {/* Eligibility */}
                        {deal.eligibility && deal.eligibility.length > 0 && (
                            <div className="mb-8">
                                <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Eligibility Requirements
                                </h2>
                                <ul className="space-y-2">
                                    {deal.eligibility.map((req, index) => (
                                        <motion.li
                                            key={index}
                                            className="flex items-start gap-3 text-muted-foreground"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                                            {req}
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Claim instructions */}
                        {deal.claimInstructions && (
                            <div className="mb-8 p-6 bg-primary/5 rounded-xl border border-primary/20">
                                <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                                    <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    How to Claim
                                </h3>
                                <p className="text-sm text-muted-foreground">{deal.claimInstructions}</p>
                            </div>
                        )}

                        {/* Error message */}
                        {error && (
                            <motion.div
                                className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                {error}
                            </motion.div>
                        )}

                        {/* Claim Button */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            {hasClaimed ? (
                                <Button variant="secondary" size="lg" className="flex-1" disabled>
                                    <svg className="w-5 h-5 mr-2 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                    Already Claimed
                                </Button>
                            ) : !isAuthenticated ? (
                                <Link href="/login" className="flex-1">
                                    <Button variant="primary" size="lg" className="w-full" magnetic>
                                        Login to Claim
                                    </Button>
                                </Link>
                            ) : isLocked && !user?.isVerified ? (
                                <Button variant="secondary" size="lg" className="flex-1" disabled>
                                    <svg className="w-5 h-5 mr-2 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                    Verification Required
                                </Button>
                            ) : (
                                <Button
                                    variant="primary"
                                    size="lg"
                                    className="flex-1"
                                    onClick={handleClaim}
                                    isLoading={isClaiming}
                                    magnetic
                                >
                                    Claim This Deal
                                </Button>
                            )}
                        </div>
                    </Card>
                </motion.div>

                {/* Success Modal */}
                <AnimatePresence>
                    {showSuccessModal && (
                        <motion.div
                            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowSuccessModal(false)}
                        >
                            <motion.div
                                className="bg-card border border-border rounded-2xl p-8 max-w-md w-full text-center"
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.9, y: 20 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <motion.div
                                    className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent-green/20 flex items-center justify-center"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                                >
                                    <svg className="w-10 h-10 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </motion.div>
                                <h2 className="text-2xl font-bold text-foreground mb-2">Deal Claimed!</h2>
                                <p className="text-muted-foreground mb-6">
                                    Your claim has been submitted successfully. Check your dashboard to track the status.
                                </p>
                                <div className="flex gap-3">
                                    <Link href="/dashboard" className="flex-1">
                                        <Button variant="primary" className="w-full">
                                            Go to Dashboard
                                        </Button>
                                    </Link>
                                    <Button variant="secondary" onClick={() => setShowSuccessModal(false)}>
                                        Close
                                    </Button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
