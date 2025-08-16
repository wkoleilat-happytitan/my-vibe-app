# Project Structure

This document outlines the folder structure and organization of the application.

## Root Structure

```
my-vibe-app/
├── prisma/                 # Database schema and migrations
├── public/                 # Static assets
├── src/                    # Source code
└── package.json            # Dependencies and scripts
```

## Source Code Organization

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── forms/             # Form components
│   ├── layout/            # Layout components
│   ├── providers/         # Context providers
│   └── ui/                # shadcn/ui components
├── hooks/                 # Custom React hooks
├── lib/                   # Utility libraries
│   ├── auth.ts            # Authentication configuration
│   ├── db.ts              # Database client
│   └── utils.ts           # Utility functions
├── types/                 # TypeScript type definitions
└── constants/             # Application constants
```

## Key Folders Explained

### `/src/components/`

- **ui/**: shadcn/ui components (Button, Card, Input, etc.)
- **forms/**: Form components for specific use cases
- **layout/**: Layout components (Header, Footer, MainLayout)
- **providers/**: React context providers

### `/src/hooks/`

- Custom React hooks for reusable logic
- Example: `useAuth` for authentication state

### `/src/lib/`

- Utility libraries and configurations
- Database client, authentication config, helper functions

### `/src/types/`

- TypeScript type definitions
- Shared interfaces and types

### `/src/constants/`

- Application constants
- Routes, API endpoints, validation rules

## Component Architecture

### Layout Components

- `MainLayout`: Standard page layout with header and footer
- `Header`: Navigation and user menu
- `Footer`: Site footer information

### Form Components

- Reusable form components for specific features
- Built using shadcn/ui components for consistency

### UI Components

- shadcn/ui components for design system consistency
- Accessible, customizable, and well-tested

## Best Practices

1. **Import Aliases**: Use `@/` prefix for clean imports
2. **Component Organization**: Group related components in folders
3. **Type Safety**: Define types in `/types` for reusability
4. **Constants**: Store configuration in `/constants`
5. **Hooks**: Extract reusable logic into custom hooks
