# JobSpire Frontend

AI Job Search Assistant Frontend built with Next.js, TypeScript, and Tailwind CSS.

## Design System

This frontend implements the **JobSpire Design System** with a clean, modern, and professional aesthetic:

- **Primary Color**: #4A6CFD (Vibrant blue)
- **Typography**: Inter font family
- **Layout**: Spacious, clean, approachable
- **Components**: Rounded corners, soft shadows, hover effects

## Directory Structure

```
src/
├── app/                    # Next.js App Router
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Main dashboard
│   ├── jobs/             # Job browsing & details
│   ├── profile/          # User profile management
│   └── settings/         # User settings
├── components/            # Reusable UI components
│   ├── ui/               # Basic UI components (buttons, inputs, etc.)
│   ├── layout/           # Layout components (header, footer, sidebar)
│   ├── forms/            # Form components with validation
│   ├── dashboard/        # Dashboard-specific components
│   ├── job/              # Job-related components
│   ├── cv/               # CV management components
│   └── auth/             # Authentication components
├── hooks/                # Custom React hooks
├── contexts/             # React Context providers
├── services/             # API service functions
├── types/                # TypeScript type definitions
├── utils/                # Utility functions
└── constants/            # Application constants

public/
├── images/               # Static images
├── icons/               # Icon assets
└── fonts/               # Custom fonts

styles/                  # Global styles and Tailwind config
tests/                   # Test files
```

## Key Features

### 1. Dashboard
- Kanban-style application tracking
- AI-powered job recommendations
- Real-time compatibility scoring

### 2. Job Discovery
- Advanced filtering system
- Semantic search capabilities
- Personalized job matching

### 3. CV Management
- AI-powered CV analysis
- Tailored CV optimization
- Multiple CV versions

### 4. Interview Preparation
- AI-generated practice questions
- STAR method guidance
- Company research tools

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Material-UI (MUI)
- **State Management**: React Context + Custom hooks
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios
- **Testing**: Jest + React Testing Library
- **Icons**: Feather Icons / Lucide React

## Design System Implementation

### Colors
```css
:root {
  --primary: #4A6CFD;
  --secondary-dark: #000000;
  --secondary-light: #555555;
  --accent-soft-blue: #E9F0FF;
  --accent-yellow: #FFD166;
  --background: #FFFFFF;
  --background-subtle: #F8F9FA;
}
```

### Components
- **Buttons**: Rounded corners (8px), multiple variants
- **Cards**: Elevated with soft shadows, hover animations
- **Input Fields**: Clean minimal style with focus states
- **Typography**: Inter font with defined hierarchy

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm test
```

## Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_ENV=development
```

## Folder Conventions

- **Components**: PascalCase (e.g., `JobCard.tsx`)
- **Hooks**: camelCase with "use" prefix (e.g., `useJobSearch.ts`)
- **Services**: camelCase (e.g., `jobService.ts`)
- **Types**: PascalCase with descriptive names (e.g., `JobApplication.ts`)
- **Utils**: camelCase (e.g., `formatDate.ts`)
