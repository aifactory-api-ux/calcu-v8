# Architecture

## Overview

Calcu v8 is a frontend-only calculator application that communicates with a backend API for performing calculations and storing history.

## Components

### Frontend (React + TypeScript + Vite)
- **Purpose:** SPA calculator interface
- **Port:** 5173 (dev), served via Nginx in production
- **Features:**
  - Responsive calculator form
  - Real-time result display
  - Calculation history list
  - Accessible UI (WCAG 2.1 A)

### Nginx
- **Purpose:** Serve built static frontend files
- **Port:** 80
- **Configuration:**
  - Serves static files from `/usr/share/nginx/html`
  - SPA fallback to `index.html`
  - Health check endpoint at `/health`

## Data Flow

1. User inputs operands and selects operation
2. Frontend sends POST request to `/api/calculate`
3. Backend processes calculation (with caching)
4. Frontend displays result and updates history

## Accessibility

- ARIA labels on all form controls
- Keyboard navigation support
- High contrast colors (≥ 4.5:1 ratio)
- Focus indicators on interactive elements
- Screen reader announcements for results

## Performance

- Lighthouse score targets: Performance >90, Accessibility >90
- Initial load <2s on 3G
- All operations <500ms
- Static asset optimization via Vite build