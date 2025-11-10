# Architecture Diagram

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                     (Next.js App Router)                        │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                          COMPONENTS                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │  Login   │  │Dashboard │  │Transaction│  │  Admin   │      │
│  │  Page    │  │  Page    │  │   Page    │  │Dashboard │      │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘      │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                        CUSTOM HOOKS                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │useAuthRequest│  │useTransaction│  │useAdminRequest│         │
│  │              │  │   Request    │  │              │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│                                                                 │
│  • Manage state (loading, error, data)                        │
│  • Call service methods                                        │
│  • Return data and methods to components                       │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                          SERVICES                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │ AuthService  │  │ Transaction  │  │AdminService  │         │
│  │              │  │   Service    │  │              │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│                                                                 │
│  • Handle data fetching                                        │
│  • Manage API calls                                            │
│  • Business logic                                              │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                      REQUEST SERVICE                            │
│                    (Base HTTP Handler)                          │
│                                                                 │
│  • GET, POST, PUT, DELETE methods                              │
│  • Error handling                                              │
│  • Request configuration                                       │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DATA LAYER / API                             │
│                                                                 │
│  • LocalStorage (current)                                      │
│  • Backend API (future)                                        │
│  • Database (future)                                           │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Example: User Login

```
1. User enters credentials
   │
   ▼
2. Login Component calls hook
   LoginPage.js → useAuthRequest.login(username, password)
   │
   ▼
3. Hook calls service
   useAuthRequest → AuthService.login(username, password)
   │
   ▼
4. Service validates and returns data
   AuthService → validates credentials → returns user data
   │
   ▼
5. Hook updates state
   useAuthRequest → setLoading(false) → returns userData
   │
   ▼
6. Component receives data
   LoginPage.js → receives userData → redirects to dashboard
   │
   ▼
7. User sees dashboard
```

## Component-Hook-Service Relationship

```
┌─────────────────────────────────────────────────────────────────┐
│                      LOGIN PAGE                                 │
│                                                                 │
│  const { login, loading, error } = useAuthRequest();           │
│                                                                 │
│  const handleLogin = async () => {                             │
│    await login(username, password);                            │
│  }                                                              │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                   useAuthRequest Hook                           │
│                                                                 │
│  const login = async (username, password) => {                 │
│    setLoading(true);                                           │
│    const userData = await AuthService.login(username, password);│
│    AuthService.saveUser(userData);                             │
│    setLoading(false);                                          │
│    return userData;                                            │
│  }                                                              │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                     AuthService                                 │
│                                                                 │
│  async login(username, password) {                             │
│    // Validate credentials                                     │
│    // Return user data                                         │
│    return { username, role, orgs };                            │
│  }                                                              │
└─────────────────────────────────────────────────────────────────┘
```

## Utilities and Constants Integration

```
┌─────────────────────────────────────────────────────────────────┐
│                      COMPONENTS                                 │
│                                                                 │
│  Import and use utilities:                                     │
│  • formatCurrency(amount)                                      │
│  • formatDate(date)                                            │
│  • getStatusColor(status)                                      │
│                                                                 │
│  Import and use constants:                                     │
│  • ORGANIZATIONS                                               │
│  • ROLES                                                       │
└─────────────────────────────────────────────────────────────────┘
                    │                      │
                    ▼                      ▼
        ┌───────────────────┐  ┌───────────────────┐
        │    UTILITIES      │  │    CONSTANTS      │
        │                   │  │                   │
        │  • formatters.js  │  │  • organizations  │
        │  • validators.js  │  │  • roles.js       │
        └───────────────────┘  └───────────────────┘
```

## File Organization

```
ccs-membership/
│
├── app/                          # Pages & Components
│   ├── components/
│   │   └── Navigation.js         # Nav bar (client component)
│   ├── login/
│   │   └── page.js              # Login page
│   ├── dashboard/
│   │   ├── page.js              # Student dashboard
│   │   └── transactions/
│   │       └── page.js          # Transaction history
│   ├── pay/
│   │   └── page.js              # Payment page
│   └── admin/
│       └── dashboard/
│           └── page.js          # Admin dashboard
│
├── services/                     # Data Layer
│   ├── RequestService.js        # Base HTTP handler
│   ├── AuthService.js           # Authentication
│   ├── TransactionService.js    # Transactions
│   └── AdminService.js          # Admin operations
│
├── hooks/                        # React Hooks
│   ├── useAuthRequest.js        # Auth hook
│   ├── useTransactionRequest.js # Transaction hook
│   └── useAdminRequest.js       # Admin hook
│
├── utilities/                    # Helper Functions
│   ├── formatters.js            # Format data
│   └── validators.js            # Validate input
│
└── constants/                    # Static Data
    ├── organizations.js         # Org data
    └── roles.js                 # Role definitions
```

## Benefits of This Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    SEPARATION OF CONCERNS                       │
│                                                                 │
│  UI Layer        → Only handles rendering                      │
│  Hook Layer      → Only handles state management               │
│  Service Layer   → Only handles data operations                │
│  Utility Layer   → Only handles formatting/validation          │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        REUSABILITY                              │
│                                                                 │
│  • Services can be used by multiple hooks                      │
│  • Hooks can be used by multiple components                    │
│  • Utilities can be used anywhere                              │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        TESTABILITY                              │
│                                                                 │
│  • Services can be tested independently                        │
│  • Hooks can be tested with React Testing Library             │
│  • Components receive props, easy to test                      │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                      MAINTAINABILITY                            │
│                                                                 │
│  • Clear file structure                                        │
│  • Single responsibility principle                             │
│  • Easy to locate and modify code                              │
└─────────────────────────────────────────────────────────────────┘
```

## Migration Path to Real API

```
Current (Mock):
Component → Hook → Service → Mock Data (setTimeout)

Future (Real API):
Component → Hook → Service → Backend API → Database
                                  ↓
                            Authentication
                            Rate Limiting
                            Error Handling
```

## Summary

This architecture provides:
- ✅ Clear separation of concerns
- ✅ Reusable code across the application
- ✅ Easy to test and maintain
- ✅ Scalable for future features
- ✅ Professional industry-standard structure
