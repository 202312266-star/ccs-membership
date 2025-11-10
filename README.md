# CCS Membership Platform

A modern, service-oriented web application for managing student organization memberships and payments at the College of Computer Studies.

## 🚀 Features

- **Student Portal**
  - View transaction history
  - Make membership payments
  - Track spending across organizations
  - Dashboard with statistics

- **Admin Dashboard**
  - View all members
  - Track total revenue
  - Monitor membership statistics
  - Manage organization data

- **Clean Architecture**
  - Service-oriented design
  - Custom React hooks
  - Reusable utilities
  - Separation of concerns

## 📋 Quick Start

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Test Accounts

**Student Accounts:**
- BSIT: `bsit` / `bsit123` (ELITES, Student Council)
- BSCS: `bscs` / `bscs123` (SPECS, Student Council)
- BSEMC: `bsemc` / `bsemc123` (IMAGES, Student Council)

**Admin Account:**
- Admin: `admin` / `admin123`

## 📁 Project Structure

```
ccs-membership/
├── app/                    # Next.js pages
│   ├── components/        # Shared components
│   ├── login/            # Login page
│   ├── dashboard/        # Student dashboard
│   ├── pay/              # Payment page
│   └── admin/            # Admin dashboard
├── services/              # Data fetching services
│   ├── RequestService.js
│   ├── AuthService.js
│   ├── TransactionService.js
│   └── AdminService.js
├── hooks/                 # Custom React hooks
│   ├── useAuthRequest.js
│   ├── useTransactionRequest.js
│   └── useAdminRequest.js
├── utilities/             # Helper functions
│   ├── formatters.js
│   └── validators.js
└── constants/             # Static data
    ├── organizations.js
    └── roles.js
```

## 🏗️ Architecture

This application follows a clean, layered architecture:

1. **Services Layer** - Handles all data fetching and API communication
2. **Hooks Layer** - Manages React state and connects services to components
3. **Utilities Layer** - Provides reusable formatting and validation functions
4. **Constants Layer** - Stores static data and configuration

### Data Flow
```
User Action → Component → Hook → Service → Data Source
```

## 📚 Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Detailed architecture documentation
- **[ARCHITECTURE_DIAGRAM.md](./ARCHITECTURE_DIAGRAM.md)** - Visual architecture diagrams
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - What was implemented
- **[QUICK_START.md](./QUICK_START.md)** - Quick start guide
- **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** - Testing checklist and guide

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, Tailwind CSS 4
- **Icons:** Lucide React
- **Language:** JavaScript (with TypeScript support)
- **State Management:** React Hooks
- **Data Storage:** LocalStorage (mock implementation)

## 🎯 Usage Examples

### Using Authentication Hook
```javascript
import { useAuthRequest } from '@/hooks/useAuthRequest';

function LoginPage() {
  const { login, loading, error } = useAuthRequest();
  
  const handleLogin = async (username, password) => {
    await login(username, password);
  };
}
```

### Using Transaction Hook
```javascript
import { useTransactionRequest } from '@/hooks/useTransactionRequest';

function TransactionsPage() {
  const { transactions, fetchTransactions } = useTransactionRequest();
  
  useEffect(() => {
    fetchTransactions(username);
  }, []);
}
```

### Using Utilities
```javascript
import { formatCurrency, getStatusColor } from '@/utilities/formatters';

const amount = formatCurrency(100); // "100 PHP"
const color = getStatusColor('completed'); // "bg-green-100 text-green-800"
```

## 🔧 Development

### Adding a New Feature

1. **Create a service** (if needed) in `/services`
2. **Create a hook** in `/hooks` to use the service
3. **Use the hook** in your component
4. **Add utilities** if needed for formatting/validation

### Code Style

- Use ES6+ features
- Follow React best practices
- Keep components small and focused
- Use custom hooks for logic
- Separate concerns (UI, logic, data)

## 🧪 Testing

Run the manual testing checklist in [TESTING_GUIDE.md](./TESTING_GUIDE.md)

Future: Add automated tests with Jest and React Testing Library

## 🚧 Current Limitations

- Mock data implementation (no real backend)
- LocalStorage for data persistence
- No real authentication/authorization
- No real payment processing

## 🔮 Future Enhancements

- [ ] Backend API integration
- [ ] Database implementation
- [ ] Real authentication (JWT)
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Advanced reporting
- [ ] Mobile app
- [ ] Unit and E2E tests

## 📝 License

This project is for educational purposes.

## 👥 Contributors

CCS Students - Activity #5 Implementation

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS
- Lucide for the beautiful icons

---

**Built with ❤️ for the College of Computer Studies**
