'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dealsApi } from '@/lib/api';
import { Deal, DealCategory } from '@/lib/types';
import DealCard from '@/components/DealCard';
import { DealCardSkeleton } from '@/components/ui/Skeleton';
import Button from '@/components/ui/Button';

const CATEGORIES: (DealCategory | 'all')[] = [
    'all',
    'Cloud',
    'Marketing',
    'Analytics',
    'Productivity',
    'Development',
    'Finance',
    'Communication',
    'Design',
    'Security',
];

export default function DealsPage() {
    const [deals, setDeals] = useState<Deal[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [selectedAccess, setSelectedAccess] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchQuery);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    // Fetch deals
    useEffect(() => {
        const fetchDeals = async () => {
            setIsLoading(true);
            try {
                const params: Record<string, string | number> = { limit: 50 };
                if (selectedCategory !== 'all') params.category = selectedCategory;
                if (selectedAccess !== 'all') params.accessLevel = selectedAccess;
                if (debouncedSearch) params.search = debouncedSearch;

                const response = await dealsApi.getAll(params);
                if (response.data.success) {
                    setDeals(response.data.deals);
                }
            } catch (error) {
                console.error('Failed to fetch deals:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchDeals();
    }, [selectedCategory, selectedAccess, debouncedSearch]);

    // Filter deals client-side for instant feedback
    const filteredDeals = useMemo(() => {
        return deals.filter((deal) => {
            const matchesSearch =
                !searchQuery ||
                deal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                deal.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                deal.partner.name.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesSearch;
        });
    }, [deals, searchQuery]);

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Explore <span className="gradient-text">Deals</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Browse our curated collection of premium SaaS deals for startups.
                    </p>
                </motion.div>

                {/* Filters */}
                <motion.div
                    className="mb-10 space-y-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    {/* Search */}
                    <div className="relative max-w-xl mx-auto">
                        <input
                            type="text"
                            placeholder="Search deals, partners, categories..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-6 py-4 pl-14 bg-card border border-border rounded-2xl text-foreground placeholder-muted focus:outline-none focus:border-primary transition-colors"
                        />
                        <svg
                            className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>

                    {/* Category filters */}
                    <div className="flex flex-wrap justify-center gap-3">
                        {CATEGORIES.map((category) => (
                            <motion.button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === category
                                        ? 'bg-primary text-white'
                                        : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50'
                                    }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {category === 'all' ? 'All Categories' : category}
                            </motion.button>
                        ))}
                    </div>

                    {/* Access level filter */}
                    <div className="flex justify-center gap-3">
                        {['all', 'public', 'verified'].map((access) => (
                            <motion.button
                                key={access}
                                onClick={() => setSelectedAccess(access)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${selectedAccess === access
                                        ? access === 'verified'
                                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                            : 'bg-primary/20 text-primary border border-primary/30'
                                        : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                                    }`}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                {access === 'verified' && (
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                )}
                                {access === 'all' ? 'All Access' : access === 'public' ? 'Public' : 'Verified Only'}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>

                {/* Results count */}
                <motion.div
                    className="mb-6 text-sm text-muted-foreground text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    {isLoading ? 'Loading deals...' : `Showing ${filteredDeals.length} deals`}
                </motion.div>

                {/* Deals Grid */}
                <AnimatePresence mode="wait">
                    {isLoading ? (
                        <motion.div
                            key="loading"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            {[...Array(6)].map((_, i) => (
                                <DealCardSkeleton key={i} />
                            ))}
                        </motion.div>
                    ) : filteredDeals.length === 0 ? (
                        <motion.div
                            key="empty"
                            className="text-center py-20"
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
                                        d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-foreground">No deals found</h3>
                            <p className="text-muted-foreground mb-6">
                                Try adjusting your filters or search query.
                            </p>
                            <Button
                                variant="secondary"
                                onClick={() => {
                                    setSelectedCategory('all');
                                    setSelectedAccess('all');
                                    setSearchQuery('');
                                }}
                            >
                                Clear Filters
                            </Button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="results"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            {filteredDeals.map((deal, index) => (
                                <DealCard key={deal._id} deal={deal} index={index} />
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
