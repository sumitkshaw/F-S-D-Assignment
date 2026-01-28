'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';
import Button from './ui/Button';

export default function Navbar() {
    const pathname = usePathname();
    const { user, isAuthenticated, logout, isLoading } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/deals', label: 'Deals' },
    ];

    const authLinks = isAuthenticated
        ? [{ href: '/dashboard', label: 'Dashboard' }]
        : [];

    const allLinks = [...navLinks, ...authLinks];

    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-50 glass"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <motion.div
                            className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center"
                            whileHover={{ scale: 1.05, rotate: 5 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <svg
                                className="w-6 h-6 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M13 10V3L4 14h7v7l9-11h-7z"
                                />
                            </svg>
                        </motion.div>
                        <span className="font-bold text-xl text-foreground group-hover:text-primary transition-colors">
                            StartupDeals
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {allLinks.map((link) => (
                            <Link key={link.href} href={link.href}>
                                <motion.span
                                    className={`relative text-sm font-medium transition-colors ${pathname === link.href
                                            ? 'text-primary'
                                            : 'text-muted-foreground hover:text-foreground'
                                        }`}
                                    whileHover={{ y: -2 }}
                                >
                                    {link.label}
                                    {pathname === link.href && (
                                        <motion.span
                                            className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                                            layoutId="navbar-underline"
                                        />
                                    )}
                                </motion.span>
                            </Link>
                        ))}
                    </div>

                    {/* Auth Section */}
                    <div className="hidden md:flex items-center gap-4">
                        {isLoading ? (
                            <div className="w-20 h-10 skeleton rounded-xl" />
                        ) : isAuthenticated ? (
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-medium">
                                        {user?.name?.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="text-sm">
                                        <p className="font-medium text-foreground">{user?.name}</p>
                                        {user?.isVerified && (
                                            <span className="text-xs text-accent-green flex items-center gap-1">
                                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                                Verified
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <Button variant="ghost" size="sm" onClick={logout}>
                                    Logout
                                </Button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link href="/login">
                                    <Button variant="ghost" size="sm">
                                        Sign In
                                    </Button>
                                </Link>
                                <Link href="/register">
                                    <Button variant="primary" size="sm" magnetic>
                                        Get Started
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-muted-foreground hover:text-foreground"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {isMobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className="md:hidden glass border-t border-border"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        <div className="px-4 py-4 space-y-3">
                            {allLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <motion.div
                                        className={`block px-4 py-2 rounded-xl text-sm font-medium ${pathname === link.href
                                                ? 'bg-primary/10 text-primary'
                                                : 'text-muted-foreground hover:bg-white/5'
                                            }`}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        {link.label}
                                    </motion.div>
                                </Link>
                            ))}

                            <div className="pt-4 border-t border-border space-y-3">
                                {isAuthenticated ? (
                                    <>
                                        <div className="flex items-center gap-3 px-4 py-2">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-medium">
                                                {user?.name?.charAt(0).toUpperCase()}
                                            </div>
                                            <span className="text-sm font-medium">{user?.name}</span>
                                        </div>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="w-full"
                                            onClick={() => {
                                                logout();
                                                setIsMobileMenuOpen(false);
                                            }}
                                        >
                                            Logout
                                        </Button>
                                    </>
                                ) : (
                                    <div className="flex gap-3">
                                        <Link href="/login" className="flex-1" onClick={() => setIsMobileMenuOpen(false)}>
                                            <Button variant="outline" size="sm" className="w-full">
                                                Sign In
                                            </Button>
                                        </Link>
                                        <Link href="/register" className="flex-1" onClick={() => setIsMobileMenuOpen(false)}>
                                            <Button variant="primary" size="sm" className="w-full">
                                                Get Started
                                            </Button>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
