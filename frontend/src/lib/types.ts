// TypeScript interfaces for the Startup Benefits Platform

export interface User {
    id: string;
    name: string;
    email: string;
    isVerified: boolean;
    companyName?: string;
    createdAt: string;
}

export interface Partner {
    name: string;
    logo: string;
    website?: string;
    description?: string;
}

export interface Deal {
    _id: string;
    title: string;
    description: string;
    longDescription?: string;
    partner: Partner;
    category: DealCategory;
    accessLevel: 'public' | 'verified';
    discount: string;
    value?: string;
    eligibility: string[];
    claimInstructions?: string;
    expiresAt?: string;
    isActive: boolean;
    featured: boolean;
    claimCount: number;
    createdAt: string;
}

export type DealCategory =
    | 'Cloud'
    | 'Marketing'
    | 'Analytics'
    | 'Productivity'
    | 'Development'
    | 'Finance'
    | 'Communication'
    | 'Design'
    | 'Security'
    | 'Other';

export type ClaimStatus = 'pending' | 'approved' | 'rejected';

export interface Claim {
    _id: string;
    user: string;
    deal: Deal;
    status: ClaimStatus;
    notes?: string;
    claimedAt: string;
    processedAt?: string;
}

export interface ClaimStatistics {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
}

// API Response types
export interface ApiResponse<T> {
    success: boolean;
    message?: string;
}

export interface AuthResponse extends ApiResponse<User> {
    token: string;
    user: User;
}

export interface DealsResponse extends ApiResponse<Deal[]> {
    count: number;
    total: number;
    totalPages: number;
    currentPage: number;
    deals: Deal[];
}

export interface DealResponse extends ApiResponse<Deal> {
    deal: Deal;
}

export interface ClaimsResponse extends ApiResponse<Claim[]> {
    count: number;
    total: number;
    totalPages: number;
    currentPage: number;
    statistics: ClaimStatistics;
    claims: Claim[];
}

export interface ClaimResponse extends ApiResponse<Claim> {
    claim: Claim;
}

export interface ClaimCheckResponse extends ApiResponse<null> {
    claimed: boolean;
    claim: Claim | null;
}

// Filter types
export interface DealFilters {
    category?: string;
    accessLevel?: string;
    search?: string;
    featured?: boolean;
    page?: number;
    limit?: number;
}
