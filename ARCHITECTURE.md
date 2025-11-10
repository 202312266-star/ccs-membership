# CCS Membership Application Architecture

## Overview
This application follows a clean, service-oriented architecture with separation of concerns between data fetching, business logic, and UI components.

## Directory Structure

```
ccs-membership/
├── app/                          # Next.js App Router pages
│   ├── components/              # Shared UI components
│   │   └── Navigation.js        # Navigation bar component
│   ├── login/                   # Login page
│   ├── dashboard/               # Student dashboard
│   │   └── transactions/        # Transaction history
│   ├── pay/                     # Payment page
│   └── admin/                   # Admin dashboard
├── services/                    # Data fetching services
│   ├── RequestService.js        # Base HTTP request handler
│   ├── AuthService.js          # Authentication service
│   ├── TransactionService.js   # Transaction operations
│   └── AdminService.js         # Admin operations
├── hooks/                       # Custom React hooks
│   ├── useAuthRequest.js       # Authentication hook
│   ├── useTransactionRequest.js # Transaction hook
│   └── useAdminRequest.js      # Admin hook
├── utilities/                   # Utility functions
│   ├── formatters.js           # Data formatting utilities
│   └── validators.js           # Validation utilities
└── constants/                   # Static data
    ├── organizations.js        # Organization data
    └── roles.js               # Role definitions
```

## Architecture Layers

### 1. Services Layer (`/services`)
**Purpose**: Handle all data fetching and API communication

- **RequestService.js**: Base class for HTTP requests
  - Provides methods: `get()`, `post()`, `put()`, `delete()`
  - Handles error management
  - Configurable base URLs

- **AuthService.js**: Authentication operations
  - Login/logout functionality
  - User session management
  - LocalStorage integration

- **TransactionService.js**: Transaction operations
  - Fetch user transactions
  - Create new transactions
  - Get transaction statistics

- **AdminService.js**: Admin operations
  - Fetch all members
  - Get revenue data
  - Dashboard statistics

### 2. Hooks Layer (`/hooks`)
**Purpose**: Custom hooks that connect services to React components

- **useAuthRequest**: Authentication hook
  - `login(username, password)`: Login user
  - `logout()`: Logout user
  - `getCurrentUser()`: Get current user
  - Returns: `{ loading, error }`

- **useTransactionRequest**: Transaction hook
  - `fetchTransactions(username)`: Get transactions
  - `fetchStats(username)`: Get statistics
  - `createTransaction(data)`: Create transaction
  - Returns: `{ transactions, stats, loading, error }`

- **useAdminRequest**: Admin hook
  - `fetchMembers()`: Get all members
  - `fetchRevenue()`: Get revenue data
  - `fetchDashboardStats()`: Get dashboard stats
  - Returns: `{ members, revenue, dashboardStats, loading, error }`

### 3. Utilities Layer (`/utilities`)
**Purpose**: Reusable helper functions

- **formatters.js**: Data formatting
  - `formatCurrency(amount)`: Format currency
  - `formatDate(dateString)`: Format dates
  - `getStatusColor(status)`: Get status badge colors
  - `capitalize(str)`: Capitalize strings

- **validators.js**: Input validation
  - `isValidEmail(email)`: Email validation
  - `validatePassword(password)`: Password strength
  - `isRequired(value)`: Required field check

### 4. Constants Layer (`/constants`)
**Purpose**: Static data and configuration

- **organizations.js**: Organization data
  - Organization list with IDs, names, programs
  - Helper functions to query organizations

- **roles.js**: Role definitions
  - Role constants (ADMIN, STUDENT)
  - Permission mappings
  - Helper functions for role checks

## Data Flow

```
User Action → Component → Hook → Service → API/LocalStorage
                ↓           ↓        ↓
              UI Update ← State ← Response
```

### Example: Login Flow

1. User submits login form in `login/page.js`
2. Component calls `login()` from `useAuthRequest` hook
3. Hook calls `AuthService.login(username, password)`
4. Service validates credentials and returns user data
5. Hook updates state and saves to localStorage
6. Component receives updated state and redirects

## Key Features

### 1. Separation of Concerns
- **Services**: Pure data fetching logic
- **Hooks**: React state management
- **Components**: UI rendering only

### 2. Reusability
- Services can be used across multiple hooks
- Hooks can be used across multiple components
- Utilities are shared across the app

### 3. Testability
- Services can be tested independently
- Hooks can be tested with React Testing Library
- Components receive props, easy to test

### 4. Maintainability
- Clear file structure
- Single responsibility principle
- Easy to locate and modify code

## Usage Examples

### Using Authentication Hook
```javascript
import { useAuthRequest } from '@/hooks/useAuthRequest';

function LoginPage() {
  const { login, loading, error } = useAuthRequest();
  
  const handleLogin = async (username, password) => {
    try {
      await login(username, password);
      // Handle success
    } catch (err) {
      // Handle error
    }
  };
}
```

### Using Transaction Hook
```javascript
import { useTransactionRequest } from '@/hooks/useTransactionRequest';

function TransactionsPage() {
  const { transactions, fetchTransactions, loading } = useTransactionRequest();
  
  useEffect(() => {
    fetchTransactions(username);
  }, []);
  
  return (
    <div>
      {loading ? 'Loading...' : transactions.map(tx => ...)}
    </div>
  );
}
```

### Using Utilities
```javascript
import { formatCurrency, getStatusColor } from '@/utilities/formatters';

function TransactionItem({ transaction }) {
  return (
    <div>
      <span>{formatCurrency(transaction.amount)}</span>
      <span className={getStatusColor(transaction.status)}>
        {transaction.status}
      </span>
    </div>
  );
}
```

## Mock Data vs Real API

Currently, all services use mock data with `setTimeout` to simulate API calls. To integrate with a real backend:

1. Update service methods to use actual API endpoints
2. Replace `setTimeout` with real `fetch` calls
3. Update base URLs in service constructors
4. Add authentication headers as needed

Example:
```javascript
// Current (Mock)
async getTransactions(username) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockData);
    }, 500);
  });
}

// Real API
async getTransactions(username) {
  return this.get(`/transactions?user=${username}`);
}
```

## Future Enhancements

1. **API Integration**: Replace mock services with real API calls
2. **Error Boundaries**: Add React error boundaries
3. **Loading States**: Global loading indicator
4. **Caching**: Implement data caching in services
5. **Optimistic Updates**: Update UI before API response
6. **WebSocket**: Real-time updates for transactions
7. **Testing**: Add unit and integration tests
8. **TypeScript**: Convert to TypeScript for type safety

## Best Practices

1. **Always use hooks in components**: Don't call services directly
2. **Handle loading and error states**: Provide user feedback
3. **Use utilities for formatting**: Keep components clean
4. **Follow naming conventions**: `use*` for hooks, `*Service` for services
5. **Keep services stateless**: State belongs in hooks/components
6. **Document complex logic**: Add comments for clarity
