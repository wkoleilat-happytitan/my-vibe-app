# Development Guide

This guide covers the development tools and workflows for the project.

## Development Tools Configured

### Code Formatting (Prettier)

- **Configuration**: `.prettierrc`
- **Ignore patterns**: `.prettierignore`
- **Plugin**: Tailwind CSS class sorting
- **Commands**:
  - `npm run format` - Format all code
  - `npm run format:check` - Check formatting without changes

### Code Linting (ESLint)

- **Configuration**: `eslint.config.mjs`
- **Rules**: Enhanced with TypeScript, React, and accessibility rules
- **Commands**:
  - `npm run lint` - Check for linting issues
  - `npm run lint:fix` - Auto-fix linting issues

### Type Checking (TypeScript)

- **Command**: `npm run type-check` - Run TypeScript compiler check

### VS Code Integration

- **Settings**: `.vscode/settings.json` - Auto-format on save, ESLint integration
- **Extensions**: `.vscode/extensions.json` - Recommended extensions

## Available Scripts

### Development

```bash
npm run dev          # Start development server with Turbopack
npm run build        # Build for production
npm run start        # Start production server
```

### Code Quality

```bash
npm run lint         # Check linting
npm run lint:fix     # Fix linting issues
npm run format       # Format code with Prettier
npm run format:check # Check formatting
npm run type-check   # TypeScript type checking
```

### Database

```bash
npm run db:generate  # Generate Prisma client
npm run db:migrate   # Run database migrations
npm run db:studio    # Open Prisma Studio
npm run db:seed      # Seed database (when implemented)
```

## Development Workflow

### 1. Before Committing

```bash
npm run format       # Format code
npm run lint:fix     # Fix linting issues
npm run type-check   # Check types
npm run build        # Ensure build works
```

### 2. VS Code Setup

1. Install recommended extensions from `.vscode/extensions.json`
2. Code will auto-format on save
3. ESLint issues will be highlighted and auto-fixed

### 3. Code Style Guidelines

#### Import Order

1. Node.js built-ins
2. External packages
3. Internal modules
4. Parent/sibling imports

#### React Components

- Use arrow functions for components
- Prefer `const` over `let`
- Use TypeScript interfaces for props
- Use self-closing tags when appropriate

#### Styling

- Use Tailwind CSS classes
- Classes are auto-sorted by Prettier plugin
- Prefer utility classes over custom CSS

## Configuration Files

- `.prettierrc` - Prettier configuration
- `.prettierignore` - Files ignored by Prettier
- `eslint.config.mjs` - ESLint configuration
- `tsconfig.json` - TypeScript configuration
- `.vscode/settings.json` - VS Code workspace settings
- `.vscode/extensions.json` - Recommended VS Code extensions

## Best Practices

1. **Always run code quality checks before committing**
2. **Use the configured import order for consistency**
3. **Follow TypeScript strict mode practices**
4. **Use semantic HTML and ARIA attributes for accessibility**
5. **Prefer composition over inheritance for components**
6. **Keep components small and focused on single responsibility**
