# Calcu v8 - Calculator Application

A responsive, accessible calculator application built with React, TypeScript, and Vite.

## Features

- Basic arithmetic operations (addition and subtraction)
- Support for integers and decimals
- Real-time result display
- Calculation history
- Responsive design (320px - 1920px)
- WCAG 2.1 A accessibility compliance
- Docker containerization with Nginx

## Tech Stack

- **Frontend:** React 18, TypeScript 5.4, Vite 5.2
- **Styling:** CSS3 with CSS Variables
- **Containerization:** Docker, docker-compose, Nginx

## Project Structure

```
project-root/
├── frontend/
│   ├── src/
│   │   ├── api/          # API client
│   │   ├── components/   # React components
│   │   ├── hooks/        # Custom React hooks
│   │   ├── styles/       # CSS styles
│   │   ├── types/        # TypeScript interfaces
│   │   └── utils/        # Utility functions
│   ├── public/           # Static assets
│   ├── Dockerfile        # Frontend container
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── nginx/
│   ├── Dockerfile        # Nginx container
│   └── nginx.conf         # Nginx configuration
├── docker-compose.yml     # Docker orchestration
├── run.sh                # Startup script
└── README.md
```

## Setup & Running

### Prerequisites

- Docker v24.0.7+
- docker-compose v2.24.6+

### Quick Start

```bash
./run.sh
```

This will build and start all containers. The app will be accessible at `http://localhost`.

### Manual Start

```bash
# Build and start containers
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop containers
docker-compose down
```

### Development

```bash
cd frontend
npm install
npm run dev
```

## Configuration

Environment variables (optional for frontend):

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:4000` |

## API Endpoints

### Calculate
- **POST** `/api/calculate`
- **Body:** `{ operand1: number, operand2: number, operation: "add" | "subtract" }`
- **Response:** `{ result: number, cached: boolean }`

### Get History
- **GET** `/api/history?limit=10&offset=0`
- **Response:** Array of calculation history records

## Health Check

Health endpoint is available at `http://localhost/health`.

## Accessibility

- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast ratio ≥ 4.5:1
- Screen reader compatible

## License

MIT