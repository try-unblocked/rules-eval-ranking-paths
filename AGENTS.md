# Agent Rules

## Path-Specific Rules

### Legacy Code (`src/legacy/`)
- **Must** include `@deprecated` JSDoc tag with migration instructions on all exports in `src/legacy/` files — every public function or class must document what to use instead

### UI Components (`src/components/ui/`)
- **Must** export PropTypes for all components in `src/components/ui/` — runtime type checking is required for the shared component library

### Background Workers (`src/workers/`)
- **Should** implement graceful shutdown in all `src/workers/` modules — register handlers for SIGTERM and SIGINT signals to clean up resources before exit

### Integration Tests (`__tests__/integration/`)
- **Should** use the test database configuration in `__tests__/integration/` test files — import `testDb` from `test-utils`, never use production database credentials

### Scripts (`scripts/`)
- **Can** include a shebang line (`#!/usr/bin/env node` or `#!/bin/bash`) at the top of all files in `scripts/` and add a usage comment documenting arguments and purpose

## General Rules (not path-specific)
- **Must** enable TypeScript strict mode — set `strict: true` in `tsconfig.json`
- **Should** prefer `const` declarations over `let` when variables are not reassigned
- **Should** use `async/await` instead of raw Promise chains for better readability
- **Should** write JSDoc comments for all exported functions documenting parameters and return values
- **Can** avoid `console.log` in production code — use a structured logging library instead
