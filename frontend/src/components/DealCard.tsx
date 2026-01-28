'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Deal } from '@/lib/types';
import Card from './ui/Card';

interface DealCardProps {
    deal: Deal;
    index?: number;
}

export default function DealCard({ deal, index = 0 }: DealCardProps) {
    const isLocked = deal.accessLevel === 'verified';

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
            <Link href={`/deals/${deal._id}`}>
                <Card tilt glow className="p-6 cursor-pointer h-full relative overflow-hidden">
                    {/* Locked Overlay */}
                    {isLocked && (
                        <div className="absolute top-4 right-4 z-10">
                            <motion.div
                                className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 text-xs"
                                whileHover={{ scale: 1.05 }}
                            >
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path
                                        fillRule="evenodd"
                                        d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                <span>Verified Only</span>
                            </motion.div>
                        </div>
                    )}

                    {/* Partner Info */}
                    <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center overflow-hidden flex-shrink-0">
                            {deal.partner.logo ? (
                                <img
                                    src={deal.partner.logo}
                                    alt={deal.partner.name}
                                    className="w-8 h-8 object-contain"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = '/placeholder-logo.svg';
                                    }}
                                />
                            ) : (
                                <span className="text-lg font-bold text-primary">
                                    {deal.partner.name.charAt(0)}
                                </span>
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs text-muted-foreground mb-1">{deal.partner.name}</p>
                            <h3 className="font-semibold text-foreground text-lg leading-tight line-clamp-2">
                                {deal.title}
                            </h3>
                        </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {deal.description}
                    </p>

                    {/* Value & Category */}
                    <div className="flex items-center gap-2 flex-wrap">
                        <motion.span
                            className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                            whileHover={{ scale: 1.05 }}
                        >
                            {deal.discount}
                        </motion.span>
                        <span className="px-3 py-1 bg-white/5 text-muted-foreground rounded-full text-xs">
                            {deal.category}
                        </span>
                    </div>

                    {/* Featured Badge */}
                    {deal.featured && (
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent-cyan" />
                    )}

                    {/* Hover Arrow */}
                    <motion.div
                        className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100"
                        initial={{ x: -10, opacity: 0 }}
                        whileHover={{ x: 0, opacity: 1 }}
                    >
                        <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </motion.div>
                </Card>
            </Link>
        </motion.div>
    );
}
