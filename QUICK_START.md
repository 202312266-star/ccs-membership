# Quick Start Guide - CCS Membership App

## Running the Application

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Open in browser**:
   ```
   http://localhost:3000
   ```

## Test Accounts

### Student Accounts
- **BSIT Student**: `bsit` / `bsit123`
  - Organizations: ELITES, Student Council
  
- **BSCS Student**: `bscs` / `bscs123`
  - Organizations: SPECS, Student Council
  
- **BSEMC Student**: `bsemc` / `bsemc123`
  - Organizations: IMAGES, Student Council

### Admin Account
- **Admin**: `admin` / `admin123`
  - Full access to admin dashboard

## Features to Test

### As a Student:
1. ✅ Login with student credentials
2. ✅ View dashboard with transaction stats
3. ✅ Navigate to transaction history
4. ✅ View past transactions
5. ✅ Make a payment for an organization
6. ✅ Logout

### As an Admin:
1. ✅ Login with admin credentials
2. ✅ View admin dashboard
3. ✅ See total revenue
4. ✅ View all members
5. ✅ Logout

## Project Structure

```
ccs-membership/
├── services/          # Data fetching services
├── hooks/            # Custom React hooks
├── utilities/        # Helper functions
├── constants/        # Static data
└── app/             # Next.js pages
    ├── login/       # Login page
    ├── dashboard/   # Student dashboard
    ├── pay/         # Payment page
    └── admin/       # Admin dashboard
```

## Key Files

- **Services**: Handle all data operations
  - `services/AuthService.js` - Authentication
  - `services/TransactionService.js` - Transactions
  - `services/AdminService.js` - Admin data

- **Hooks**: Connect services to components
  - `hooks/useAuthRequest.js` - Auth hook
  - `hooks/useTransactionRequest.js` - Transaction hook
  - `hooks/useAdminRequest.js` - Admin hook

- **Utilities**: Reusable functions
  - `utilities/formatters.js` - Format data
  - `utilities/validators.js` - Validate input

## Development Tips

### Adding a New Feature

1. **Create a service** (if needed):
   ```javascript
   // services/NewService.js
   import { RequestService } from './RequestService';
   
   class NewService extends RequestService {
     async getData() {
       // Implementation
     }
   }
   
   export default new NewService();
   ```

2. **Create a hook**:
   ```javascript
   // hooks/useNewRequest.js
   import { useState } from 'react';
   import NewService from '@/services/NewService';
   
   export function useNewRequest() {
     const [data, setData] = useState(null);
     const [loading, setLoading] = useState(false);
     
     const fetchData = async () => {
       setLoading(true);
       const result = await NewService.getData();
       setData(result);
       setLoading(false);
     };
     
     return { data, loading, fetchData };
   }
   ```

3. **Use in component**:
   ```javascript
   // app/new-page/page.js
   'use client';
   import { useNewRequest } from '@/hooks/useNewRequest';
   
   export default function NewPage() {
     const { data, loading, fetchData } = useNewRequest();
     
     useEffect(() => {
       fetchData();
     }, []);
     
     return <div>{loading ? 'Loading...' : data}</div>;
   }
   ```

## Common Issues

### Issue: Import errors with `@/` paths
**Solution**: Make sure `jsconfig.json` exists with path aliases configured

### Issue: "localStorage is not defined"
**Solution**: Use `'use client'` directive at the top of the file

### Issue: Layout errors
**Solution**: Keep root layout as server component, use client components for interactive parts

## Documentation

- **Architecture**: See `ARCHITECTURE.md` for detailed architecture documentation
- **Implementation**: See `IMPLEMENTATION_SUMMARY.md` for what was implemented
- **This Guide**: Quick reference for getting started

## Need Help?

1. Check the documentation files
2. Review the code comments in services and hooks
3. Look at existing pages for examples
4. Test with the provided mock accounts

## Next Steps

After familiarizing yourself with the app:
1. Explore the service architecture
2. Try modifying a hook
3. Add a new utility function
4. Create a new page using existing services
5. Plan backend API integration

Happy coding! 🚀
