# JobSpire Backend

AI Job Search Assistant Backend API built with Node.js, Express.js, and JavaScript.

## Architecture Overview

This backend follows a strict **Layered Architecture** pattern to ensure maintainability, scalability, and separation of concerns:

```
Routes → Middlewares → Controllers → Services → Models/Data Access (Knex.js)
```

### Core Principles
- **Single Responsibility**: Each layer has a specific purpose
- **Dependency Injection**: Services are injected into controllers
- **Business Logic Isolation**: All business logic resides in Services layer
- **Middleware-First**: Extensive use of middleware for cross-cutting concerns

## Directory Structure

```
src/
├── routes/           # API route definitions
├── middlewares/      # Custom middleware functions
│   ├── auth/        # Authentication & authorization
│   ├── validation/  # Request validation (Zod schemas)
│   ├── error/       # Centralized error handling
│   ├── cors/        # CORS configuration
│   └── rate-limit/  # Rate limiting
├── controllers/      # Route handlers (thin layer)
├── services/         # Business logic layer
│   ├── auth/        # Authentication services
│   ├── user/        # User management
│   ├── job/         # Job aggregation & matching
│   ├── cv/          # CV parsing & analysis
│   ├── ai/          # AI integration (OpenAI/Gemini)
│   ├── crawler/     # Web scraping services
│   └── notification/ # Email/push notifications
├── models/          # Database models (Prisma)
├── types/           # TypeScript type definitions
├── utils/           # Utility functions
└── config/          # Configuration files

prisma/
├── schema/          # Prisma schema definitions
└── migrations/      # Database migrations

tests/
├── unit/           # Unit tests
├── integration/    # Integration tests
└── e2e/           # End-to-end tests
```

## Key Features

### 1. Job Aggregation System
- Automated crawling from multiple job boards
- Data normalization and deduplication
- Real-time job updates

### 2. AI-Powered Matching
- Semantic CV analysis using AI
- Intelligent job matching algorithms
- Compatibility scoring system

### 3. CV Optimization
- AI-driven CV parsing
- Personalized improvement suggestions
- Tailored CV generation for specific jobs

### 4. Interview Preparation
- AI-generated interview questions
- STAR method guidance
- Company-specific preparation tips

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: JavaScript (ES6+)
- **Database**: PostgreSQL
- **Query Builder**: Knex.js
- **Cache**: Redis
- **AI APIs**: OpenAI GPT-4o / Google Gemini
- **Web Scraping**: Puppeteer
- **Task Queue**: Redis
- **Validation**: Joi
- **Testing**: Jest
- **Documentation**: Swagger/OpenAPI

## Getting Started

```bash
# Install dependencies
npm install

# Set up database
npm run db:migrate

# Seed database (optional)
npm run db:seed

# Start development server
npm run dev

# Run tests
npm test
```

## Environment Variables

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=jobspire_dev
DB_USER=postgres
DB_PASSWORD=password

# Redis & APIs
REDIS_URL=redis://...
OPENAI_API_KEY=...
GEMINI_API_KEY=...
JWT_SECRET=...
```
