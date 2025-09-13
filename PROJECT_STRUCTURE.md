# JobSpire - AI Job Search Assistant
## Cấu trúc Dự án Hoàn chỉnh

Dự án được chia thành 2 phần chính: **Backend API** và **Frontend Web Application**, tuân theo kiến trúc microservices và best practices hiện đại.

## 📁 Tổng quan Cấu trúc

```
jobspire/
├── jobspire-backend/          # Node.js + Express.js API
├── jobspire-frontend/         # Next.js React Application
├── Project_Description.md     # Mô tả dự án chi tiết
├── Project_Technical_use.md   # Công nghệ sử dụng
├── Project_Design.json        # Design system
└── PROJECT_STRUCTURE.md       # File này
```

## 🚀 Backend (jobspire-backend)

### Kiến trúc Layered Architecture
```
src/
├── routes/                    # API route definitions
│   ├── auth.ts               # Authentication routes
│   ├── users.ts              # User management
│   ├── jobs.ts               # Job-related endpoints
│   ├── cv.ts                 # CV management
│   ├── applications.ts       # Job applications
│   └── index.ts              # Route aggregator
│
├── middlewares/               # Middleware functions
│   ├── auth/                 # Authentication & authorization
│   │   ├── authenticate.ts   # JWT verification
│   │   └── authorize.ts      # Role-based access
│   ├── validation/           # Request validation
│   │   ├── schemas.ts        # Zod validation schemas
│   │   └── validator.ts      # Validation middleware
│   ├── error/                # Error handling
│   │   ├── errorHandler.ts   # Global error handler
│   │   └── notFound.ts       # 404 handler
│   ├── cors/                 # CORS configuration
│   └── rate-limit/           # Rate limiting
│
├── controllers/               # Route handlers (thin layer)
│   ├── AuthController.ts     # Authentication logic
│   ├── UserController.ts     # User operations
│   ├── JobController.ts      # Job operations
│   ├── CVController.ts       # CV operations
│   └── ApplicationController.ts
│
├── services/                  # Business logic layer
│   ├── auth/                 # Authentication services
│   │   ├── AuthService.ts    # Login, register, JWT
│   │   └── PasswordService.ts # Password hashing
│   ├── user/                 # User management
│   │   ├── UserService.ts    # User CRUD operations
│   │   └── ProfileService.ts # Profile management
│   ├── job/                  # Job-related services
│   │   ├── JobService.ts     # Job CRUD
│   │   ├── JobMatchService.ts # AI matching logic
│   │   └── JobAggregatorService.ts # Job collection
│   ├── cv/                   # CV processing
│   │   ├── CVService.ts      # CV management
│   │   ├── CVParserService.ts # AI CV parsing
│   │   └── CVAnalysisService.ts # CV analysis
│   ├── ai/                   # AI integration
│   │   ├── OpenAIService.ts  # OpenAI API integration
│   │   ├── GeminiService.ts  # Google Gemini API
│   │   └── EmbeddingService.ts # Vector embeddings
│   ├── crawler/              # Web scraping
│   │   ├── CrawlerService.ts # Main crawler logic
│   │   ├── TopCVCrawler.ts   # TopCV scraping
│   │   └── VietnamWorksCrawler.ts
│   └── notification/         # Notifications
│       ├── EmailService.ts   # Email notifications
│       └── PushService.ts    # Push notifications
│
├── models/                   # Database models (Prisma)
├── types/                    # TypeScript definitions
│   ├── auth.ts              # Auth-related types
│   ├── user.ts              # User types
│   ├── job.ts               # Job types
│   └── api.ts               # API response types
├── utils/                    # Utility functions
│   ├── logger.ts            # Logging utility
│   ├── validation.ts        # Validation helpers
│   └── fileUpload.ts        # File handling
└── config/                   # Configuration
    ├── database.ts          # DB configuration
    ├── redis.ts             # Redis setup
    └── swagger.ts           # API documentation
```

### Công nghệ Backend
- **Runtime**: Node.js
- **Framework**: Express.js + TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **Cache**: Redis
- **AI APIs**: OpenAI GPT-4o, Google Gemini
- **Web Scraping**: Puppeteer
- **Validation**: Zod
- **Authentication**: JWT
- **Documentation**: Swagger/OpenAPI

## 🎨 Frontend (jobspire-frontend)

### Next.js App Router Structure
```
src/
├── app/                      # Next.js App Router
│   ├── (auth)/              # Authentication group
│   │   ├── login/           # Login page
│   │   ├── register/        # Registration page
│   │   └── layout.tsx       # Auth layout
│   ├── dashboard/           # Main dashboard
│   │   ├── page.tsx         # Dashboard overview
│   │   ├── applications/    # Application tracking
│   │   ├── recommendations/ # AI job recommendations
│   │   └── analytics/       # User analytics
│   ├── jobs/                # Job browsing
│   │   ├── page.tsx         # Job listing
│   │   ├── [id]/           # Job detail page
│   │   └── search/         # Advanced search
│   ├── profile/             # User profile
│   │   ├── page.tsx         # Profile overview
│   │   ├── cv/             # CV management
│   │   └── preferences/     # Job preferences
│   ├── settings/            # User settings
│   ├── layout.tsx           # Root layout
│   ├── loading.tsx          # Global loading UI
│   ├── error.tsx            # Error boundary
│   └── not-found.tsx        # 404 page
│
├── components/               # Reusable components
│   ├── ui/                  # Basic UI components
│   │   ├── Button.tsx       # Custom button
│   │   ├── Input.tsx        # Form inputs
│   │   ├── Card.tsx         # Card component
│   │   ├── Modal.tsx        # Modal dialogs
│   │   └── index.ts         # Component exports
│   ├── layout/              # Layout components
│   │   ├── Header.tsx       # App header
│   │   ├── Sidebar.tsx      # Navigation sidebar
│   │   ├── Footer.tsx       # App footer
│   │   └── Navigation.tsx   # Main navigation
│   ├── forms/               # Form components
│   │   ├── LoginForm.tsx    # Login form
│   │   ├── CVUploadForm.tsx # CV upload
│   │   └── JobFilterForm.tsx # Job filtering
│   ├── dashboard/           # Dashboard components
│   │   ├── StatsCards.tsx   # Statistics cards
│   │   ├── ApplicationKanban.tsx # Kanban board
│   │   └── RecommendationList.tsx
│   ├── job/                 # Job-related components
│   │   ├── JobCard.tsx      # Job listing card
│   │   ├── JobDetail.tsx    # Job details
│   │   ├── JobFilter.tsx    # Filtering options
│   │   └── CompatibilityScore.tsx # AI scoring
│   ├── cv/                  # CV components
│   │   ├── CVList.tsx       # CV management
│   │   ├── CVViewer.tsx     # CV preview
│   │   ├── CVAnalysis.tsx   # AI analysis display
│   │   └── CVOptimizer.tsx  # CV suggestions
│   └── auth/                # Auth components
│       ├── AuthGuard.tsx    # Route protection
│       └── AuthProvider.tsx # Auth context
│
├── hooks/                   # Custom React hooks
│   ├── useAuth.ts          # Authentication hook
│   ├── useJobSearch.ts     # Job search logic
│   ├── useCV.ts            # CV management
│   └── useLocalStorage.ts  # Local storage hook
│
├── contexts/                # React contexts
│   ├── AuthContext.tsx     # Authentication state
│   ├── ThemeContext.tsx    # Theme management
│   └── NotificationContext.tsx # Notifications
│
├── services/                # API service functions
│   ├── api.ts              # Axios configuration
│   ├── authService.ts      # Auth API calls
│   ├── jobService.ts       # Job API calls
│   ├── cvService.ts        # CV API calls
│   └── userService.ts      # User API calls
│
├── types/                   # TypeScript definitions
│   ├── auth.ts             # Authentication types
│   ├── user.ts             # User types
│   ├── job.ts              # Job types
│   └── api.ts              # API types
│
├── utils/                   # Utility functions
│   ├── formatters.ts       # Data formatting
│   ├── validators.ts       # Form validation
│   ├── constants.ts        # App constants
│   └── helpers.ts          # General helpers
│
└── constants/               # Application constants
    ├── routes.ts           # Route definitions
    ├── apiEndpoints.ts     # API endpoints
    └── designTokens.ts     # Design system tokens
```

### Công nghệ Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Material-UI
- **State Management**: React Context + Custom Hooks
- **Forms**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Animation**: Framer Motion

## 🗄️ Database Schema

### Các Model chính:
- **User**: Thông tin người dùng cơ bản
- **UserProfile**: Hồ sơ chi tiết, kỹ năng, preferences
- **CV**: Quản lý nhiều phiên bản CV
- **CVAnalysis**: Kết quả phân tích AI của CV
- **Job**: Thông tin công việc từ các nguồn
- **JobApplication**: Theo dõi đơn ứng tuyển
- **JobMatch**: Kết quả matching AI
- **JobPreference**: Tùy chọn tìm kiếm của user
- **InterviewPrep**: Chuẩn bị phỏng vấn với AI

## 🔄 Workflow chính

### 1. User Journey
```
Đăng ký → Upload CV → AI phân tích CV → Nhận gợi ý job → 
Tối ưu CV cho job cụ thể → Nộp đơn → Theo dõi trạng thái → 
Chuẩn bị phỏng vấn với AI
```

### 2. AI Processing Pipeline
```
Job Crawler → Data Normalization → AI Embedding → 
CV Analysis → Semantic Matching → Compatibility Scoring → 
Recommendations → CV Optimization → Interview Prep
```

## 🚀 Deployment Strategy

### Backend Deployment
- **Containerization**: Docker
- **Cloud**: AWS/Google Cloud
- **Database**: Managed PostgreSQL
- **Cache**: Redis Cloud
- **File Storage**: AWS S3/Google Cloud Storage

### Frontend Deployment
- **Platform**: Vercel (recommended for Next.js)
- **CDN**: Automatic with Vercel
- **Environment**: Production/Staging separation

## 📋 Development Workflow

### 1. Setup Commands
```bash
# Backend
cd jobspire-backend
npm install
npx prisma generate
npm run dev

# Frontend  
cd jobspire-frontend
npm install
npm run dev
```

### 2. Development Principles
- **Layered Architecture**: Strict separation of concerns
- **Type Safety**: Full TypeScript coverage
- **Testing**: Unit + Integration tests
- **Code Quality**: ESLint + Prettier
- **Documentation**: Swagger for API, Storybook for components

### 3. Git Workflow
- **Feature branches**: `feature/job-matching`
- **Pull requests**: Required for main branch
- **CI/CD**: Automated testing and deployment

## 📊 Monitoring & Analytics

### Backend Monitoring
- **Logging**: Structured logging with Winston
- **Metrics**: API response times, error rates
- **Health Checks**: Database, Redis, AI APIs

### Frontend Analytics
- **User Behavior**: Job search patterns
- **Performance**: Core Web Vitals
- **Error Tracking**: Client-side error monitoring

Cấu trúc này đảm bảo dự án có thể mở rộng, dễ bảo trì và tuân theo các best practices của ngành công nghiệp.
