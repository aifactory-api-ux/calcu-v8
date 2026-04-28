# SPEC.md

## 1. TECHNOLOGY STACK

- **Backend**
  - Node.js v20.11.1
  - Express v4.18.2
  - PostgreSQL v15.5
  - Redis v7.2
  - TypeScript v5.4.4
  - dotenv v16.4.5
  - pg v8.11.3
  - ioredis v5.4.1
  - express-validator v7.0.1
  - cors v2.8.5

- **Frontend**
  - React v18.2.0
  - TypeScript v5.4.4
  - Vite v5.2.0
  - Axios v1.6.7
  - React Hook Form v7.51.2

- **Infrastructure**
  - Docker v24.0.7
  - docker-compose v2.24.6
  - Nginx v1.25.4

## 2. DATA CONTRACTS

### TypeScript Interfaces (Backend & Frontend)

```typescript
// Calculation request payload
export interface CalculationRequest {
  operand1: number;
  operand2: number;
  operation: 'add' | 'subtract';
}

// Calculation response payload
export interface CalculationResponse {
  result: number;
  cached: boolean;
}

// Calculation history record (DB)
export interface CalculationHistory {
  id: number;
  operand1: number;
  operand2: number;
  operation: 'add' | 'subtract';
  result: number;
  created_at: string; // ISO 8601 timestamp
}
```

### PostgreSQL Table Schema

```sql
CREATE TABLE calculation_history (
  id SERIAL PRIMARY KEY,
  operand1 NUMERIC NOT NULL,
  operand2 NUMERIC NOT NULL,
  operation VARCHAR(8) NOT NULL CHECK (operation IN ('add', 'subtract')),
  result NUMERIC NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

## 3. API ENDPOINTS

### 1. Calculate

- **Method:** POST
- **Path:** `/api/calculate`
- **Request Body:** `CalculationRequest`
  ```json
  {
    "operand1": 5,
    "operand2": 3,
    "operation": "add"
  }
  ```
- **Response:** `CalculationResponse`
  ```json
  {
    "result": 8,
    "cached": false
  }
  ```
- **Status Codes:**
  - 200: Success
  - 400: Validation error (invalid input)
  - 500: Internal server error

### 2. Get Calculation History

- **Method:** GET
- **Path:** `/api/history`
- **Query Parameters:**
  - `limit` (optional, integer, default: 10)
  - `offset` (optional, integer, default: 0)
- **Response:** Array of `CalculationHistory`
  ```json
  [
    {
      "id": 1,
      "operand1": 5,
      "operand2": 3,
      "operation": "add",
      "result": 8,
      "created_at": "2024-06-10T12:34:56.789Z"
    }
  ]
  ```
- **Status Codes:**
  - 200: Success
  - 500: Internal server error

## 4. FILE STRUCTURE

```
/
├── docker-compose.yml                # Orchestrates backend, frontend, db, redis, nginx
├── .env.example                     # Template for environment variables
├── .gitignore                       # Git ignore rules
├── README.md                        # Project documentation
├── run.sh                           # Root-level startup script
├── backend/
│   ├── Dockerfile                   # Backend service Dockerfile (EXPOSE 4000)
│   ├── package.json                 # Backend dependencies and scripts
│   ├── tsconfig.json                # TypeScript config for backend
│   ├── src/
│   │   ├── index.ts                 # Express app entry point
│   │   ├── app.ts                   # Express app instance and middleware
│   │   ├── routes/
│   │   │   ├── calculate.ts         # /api/calculate route handler
│   │   │   └── history.ts           # /api/history route handler
│   │   ├── controllers/
│   │   │   ├── calculateController.ts # Calculation logic controller
│   │   │   └── historyController.ts   # History retrieval controller
│   │   ├── services/
│   │   │   ├── calculationService.ts # Performs calculation, cache, and DB logic
│   │   │   ├── cacheService.ts       # Redis cache logic
│   │   │   └── dbService.ts          # PostgreSQL DB logic
│   │   ├── models/
│   │   │   ├── CalculationRequest.ts # CalculationRequest interface
│   │   │   ├── CalculationResponse.ts # CalculationResponse interface
│   │   │   └── CalculationHistory.ts # CalculationHistory interface
│   │   ├── utils/
│   │   │   └── validators.ts         # Input validation logic
│   │   └── config/
│   │       ├── db.ts                 # PostgreSQL connection config
│   │       ├── redis.ts              # Redis connection config
│   │       └── env.ts                # Loads and validates env variables
│   └── start.sh                      # Backend startup script
├── frontend/
│   ├── Dockerfile                   # Frontend service Dockerfile (EXPOSE 5173)
│   ├── package.json                 # Frontend dependencies and scripts
│   ├── tsconfig.json                # TypeScript config for frontend
│   ├── vite.config.ts               # Vite config
│   ├── public/
│   │   └── index.html               # HTML entry point
│   ├── src/
│   │   ├── main.tsx                 # React entry point
│   │   ├── App.tsx                  # Root React component
│   │   ├── api/
│   │   │   └── calculatorApi.ts     # Axios API client
│   │   ├── hooks/
│   │   │   └── useCalculator.ts     # React hook for calculator state
│   │   ├── components/
│   │   │   ├── CalculatorForm.tsx   # Calculator input form
│   │   │   ├── ResultDisplay.tsx    # Displays calculation result
│   │   │   └── HistoryList.tsx      # Displays calculation history
│   │   └── types/
│   │       ├── CalculationRequest.ts # CalculationRequest interface
│   │       ├── CalculationResponse.ts # CalculationResponse interface
│   │       └── CalculationHistory.ts # CalculationHistory interface
│   └── start.sh                      # Frontend startup script
├── nginx/
│   ├── Dockerfile                   # Nginx Dockerfile (EXPOSE 80)
│   └── nginx.conf                   # Nginx reverse proxy config
```

### PORT TABLE

| Service   | Listening Port | Path           |
|-----------|---------------|----------------|
| backend   | 4000          | backend/       |
| frontend  | 5173          | frontend/      |
| nginx     | 80            | nginx/         |
| postgres  | 5432          | (docker image) |
| redis     | 6379          | (docker image) |

### SHARED MODULES

| Shared path      | Imported by services |
|------------------|---------------------|
| N/A              | N/A                 |

## 5. ENVIRONMENT VARIABLES

| Name                | Type    | Description                                         | Example Value                |
|---------------------|---------|-----------------------------------------------------|------------------------------|
| NODE_ENV            | string  | Node.js environment                                 | development                  |
| PORT                | number  | Backend listening port                              | 4000                         |
| FRONTEND_PORT       | number  | Frontend listening port                             | 5173                         |
| POSTGRES_HOST       | string  | PostgreSQL host                                     | db                           |
| POSTGRES_PORT       | number  | PostgreSQL port                                     | 5432                         |
| POSTGRES_DB         | string  | PostgreSQL database name                            | calcu                        |
| POSTGRES_USER       | string  | PostgreSQL username                                 | calcu_user                   |
| POSTGRES_PASSWORD   | string  | PostgreSQL password                                 | supersecret                  |
| REDIS_HOST          | string  | Redis host                                          | redis                        |
| REDIS_PORT          | number  | Redis port                                          | 6379                         |
| REDIS_PASSWORD      | string  | Redis password (optional, blank if not set)         |                              |
| API_BASE_URL        | string  | Frontend: Base URL for backend API                  | http://localhost/api         |
| VITE_API_BASE_URL   | string  | Frontend: Vite env var for backend API base URL     | http://localhost/api         |

## 6. IMPORT CONTRACTS

### Backend

- `from ./models/CalculationRequest import CalculationRequest`
- `from ./models/CalculationResponse import CalculationResponse`
- `from ./models/CalculationHistory import CalculationHistory`
- `from ./controllers/calculateController import calculate`
- `from ./controllers/historyController import getHistory`
- `from ./services/calculationService import calculateOperation, cacheResult, getCachedResult, saveToHistory`
- `from ./services/cacheService import getCache, setCache`
- `from ./services/dbService import insertHistory, fetchHistory`
- `from ./utils/validators import validateCalculationRequest`
- `from ./config/db import dbPool`
- `from ./config/redis import redisClient`
- `from ./config/env import envConfig`

### Frontend

- `import { CalculationRequest } from '../types/CalculationRequest'`
- `import { CalculationResponse } from '../types/CalculationResponse'`
- `import { CalculationHistory } from '../types/CalculationHistory'`
- `import { useCalculator } from '../hooks/useCalculator'`
- `import { calculate, getHistory } from '../api/calculatorApi'`
- `import CalculatorForm from '../components/CalculatorForm'`
- `import ResultDisplay from '../components/ResultDisplay'`
- `import HistoryList from '../components/HistoryList'`

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### React Hook

```typescript
useCalculator() → {
  operand1: number;
  operand2: number;
  operation: 'add' | 'subtract';
  result: number | null;
  cached: boolean;
  loading: boolean;
  error: string | null;
  history: CalculationHistory[];
  calculate: (data: CalculationRequest) => Promise<void>;
  fetchHistory: () => Promise<void>;
  setOperand1: (value: number) => void;
  setOperand2: (value: number) => void;
  setOperation: (op: 'add' | 'subtract') => void;
}
```

### Components

- **CalculatorForm**
  - `props: {`
    - `operand1: number;`
    - `operand2: number;`
    - `operation: 'add' | 'subtract';`
    - `onOperand1Change: (value: number) => void;`
    - `onOperand2Change: (value: number) => void;`
    - `onOperationChange: (op: 'add' | 'subtract') => void;`
    - `onSubmit: (data: CalculationRequest) => void;`
    - `loading: boolean;`
    - `error: string | null;`
  - `}`

- **ResultDisplay**
  - `props: {`
    - `result: number | null;`
    - `cached: boolean;`
    - `loading: boolean;`
    - `error: string | null;`
  - `}`

- **HistoryList**
  - `props: {`
    - `history: CalculationHistory[];`
    - `loading: boolean;`
  - `}`

## 8. FILE EXTENSION CONVENTION

- **Frontend files:** `.tsx` (TypeScript React)
- **Backend files:** `.ts` (TypeScript)
- **Project language:** TypeScript (all files use `.ts`/`.tsx`)
- **Entry point:** `/src/main.tsx` (as referenced in `public/index.html` via `<script type="module" src="/src/main.tsx"></script>`)
