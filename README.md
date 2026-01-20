# Piano Learning Platform

A modern, full-featured piano learning platform built with Next.js 14, TypeScript, and TailwindCSS.

## Features

- 🔐 **Authentication Flow** - Fake authentication with login/logout
- 📚 **Course Management** - Browse and view piano courses
- 🎨 **Modern UI** - Elegant, minimal design with premium feel
- ✅ **Form Validation** - Zod schema validation for forms
- 🛡️ **Protected Routes** - Middleware-based route protection
- 📱 **Responsive Design** - Works on all device sizes

## Tech Stack

- **Next.js 14** (App Router)
- **React 19**
- **TypeScript**
- **TailwindCSS**
- **Zod** (Form validation)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── login/              # Login page
│   ├── dashboard/          # User dashboard (protected)
│   ├── courses/            # Course listing (protected)
│   │   └── [id]/          # Course detail page
│   ├── layout.tsx          # Root layout with nav
│   ├── middleware.ts       # Route protection
│   └── page.tsx            # Home page (redirects)
│
├── components/
│   ├── common/             # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Loading.tsx
│   │   ├── ErrorMessage.tsx
│   │   └── NavLinks.tsx
│   ├── course/             # Course-specific components
│   │   └── CourseCard.tsx
│   ├── form/               # Form components
│   │   └── FormInput.tsx
│   └── providers/          # Context providers
│       └── AuthProvider.tsx
│
├── hooks/
│   └── useAuth.ts          # Authentication hook
│
├── services/
│   ├── auth.service.ts     # Authentication logic
│   └── course.service.ts   # Course data fetching
│
├── types/
│   ├── auth.ts             # Auth type definitions
│   └── course.ts           # Course type definitions
│
└── utils/
    ├── constants.ts        # App constants
    └── storage.ts          # LocalStorage utilities
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Credentials

- **Email:** `student@example.com`
- **Password:** `password123`

Or:

- **Email:** `demo@example.com`
- **Password:** `demo123`

## Architecture Decisions

### Why This Structure?

1. **Separation of Concerns** - Services handle business logic, components handle UI
2. **Type Safety** - TypeScript types ensure data consistency
3. **Reusability** - Components are designed to be reusable across the app
4. **Scalability** - Structure supports growth and new features

### Authentication Flow

- Uses localStorage for client-side auth (fake authentication)
- `useAuth` hook provides global auth state
- Protected routes check auth on client-side
- Middleware structure in place for future cookie-based auth

### Form Validation

- Zod schemas define validation rules
- Field-level error messages
- Real-time validation feedback
- Prevents invalid form submissions

## Key Features Explained

### Protected Routes

Routes like `/dashboard` and `/courses` are protected. Unauthenticated users are redirected to `/login`.

### Server vs Client Components

- **Server Components** (`courses/page.tsx`) - Fetch data on server
- **Client Components** (`login/page.tsx`) - Handle interactivity and state

### State Management

- `useAuth` hook manages global authentication state
- Local component state for forms
- No prop drilling - hooks provide direct access

## Building for Production

```bash
npm run build
npm start
```

## License

This is a learning project demonstrating modern frontend architecture and best practices.
