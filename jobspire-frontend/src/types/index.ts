// User types
export interface User {
    id: string
    email: string
    firstName: string
    lastName: string
    phone?: string
    avatar?: string
    isActive: boolean
    createdAt: string
    updatedAt: string
}

export interface UserProfile {
    id: string
    userId: string
    dateOfBirth?: string
    location?: string
    website?: string
    linkedin?: string
    github?: string
    currentTitle?: string
    experienceLevel: ExperienceLevel
    expectedSalary?: number
    preferredLocation?: string
    workType: WorkType
    bio?: string
    skills: string[]
    createdAt: string
    updatedAt: string
}

// Job types
export interface Job {
    id: string
    title: string
    company: string
    location: string
    description: string
    requirements: string
    benefits?: string
    salaryMin?: number
    salaryMax?: number
    currency: string
    workType: WorkType
    experienceLevel: ExperienceLevel
    sourceUrl: string
    sourcePlatform: string
    externalId?: string
    category?: string
    tags: string[]
    skills: string[]
    isProcessed: boolean
    embedding?: string
    isActive: boolean
    publishedAt?: string
    expiresAt?: string
    createdAt: string
    updatedAt: string
}

// CV types
export interface CV {
    id: string
    userId: string
    title: string
    fileName: string
    filePath: string
    fileSize: number
    mimeType: string
    extractedData?: any
    personalInfo?: any
    experience?: any
    education?: any
    skills: string[]
    languages: string[]
    certifications?: any
    isDefault: boolean
    isActive: boolean
    createdAt: string
    updatedAt: string
}

// Application types
export interface JobApplication {
    id: string
    userId: string
    jobId: string
    cvId: string
    status: ApplicationStatus
    notes?: string
    appliedAt?: string
    respondedAt?: string
    interviewAt?: string
    compatibilityScore?: number
    matchAnalysis?: any
    createdAt: string
    updatedAt: string
}

// Enums
export type ExperienceLevel =
    | 'INTERN'
    | 'JUNIOR'
    | 'MIDDLE'
    | 'SENIOR'
    | 'LEAD'
    | 'MANAGER'
    | 'DIRECTOR'

export type WorkType =
    | 'FULL_TIME'
    | 'PART_TIME'
    | 'CONTRACT'
    | 'FREELANCE'
    | 'REMOTE'
    | 'HYBRID'

export type ApplicationStatus =
    | 'SAVED'
    | 'APPLIED'
    | 'REVIEWING'
    | 'INTERVIEW_SCHEDULED'
    | 'INTERVIEWED'
    | 'OFFER_RECEIVED'
    | 'ACCEPTED'
    | 'REJECTED'
    | 'WITHDRAWN'

// API Response types
export interface ApiResponse<T = any> {
    success: boolean
    data?: T
    message?: string
    error?: string
}

export interface PaginatedResponse<T = any> extends ApiResponse<T[]> {
    pagination: {
        page: number
        limit: number
        total: number
        totalPages: number
    }
}
