# 🏗️ ScholarTrack Architecture Guide

## System Overview

```
┌─────────────────────────────────────────────────────────┐
│                   Browser (User Interface)               │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐   │
│  │Dashboard│  │ Search  │  │  Apps   │  │ Profile │   │
│  └────┬────┘  └────┬────┘  └────┬────┘  └────┬────┘   │
└───────┼───────────┼────────────┼───────────┼──────────┘
        │           │            │           │
        └───────────┴────────────┴───────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │   React Router v6     │  ← Navigation
        └───────────┬───────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │    App.tsx (Root)     │  ← Entry Point
        └───────────┬───────────┘
                    │
        ┌───────────┴───────────┐
        │   Context Providers   │  ← State Management
        │  ┌─────────────────┐  │
        │  │  Auth Context   │  │  ← User authentication
        │  ├─────────────────┤  │
        │  │ Scholar Context │  │  ← Data management
        │  ├─────────────────┤  │
        │  │ Theme Context   │  │  ← Dark mode
        │  └─────────────────┘  │
        └───────────┬───────────┘
                    │
        ┌───────────┴───────────┐
        │   Page Components     │
        │  ┌─────────────────┐  │
        │  │  Dashboard.tsx  │  │
        │  │  SearchPage.tsx │  │
        │  │  Apps Page.tsx  │  │
        │  │  Profile.tsx    │  │
        │  └─────────────────┘  │
        └───────────┬───────────┘
                    │
        ┌───────────┴───────────┐
        │  Shared Components    │
        │  ┌─────────────────┐  │
        │  │  Layout.tsx     │  │  ← App wrapper
        │  │  ScholarCard    │  │  ← Reusable UI
        │  │  AppTracker     │  │  ← Features
        │  └─────────────────┘  │
        └───────────┬───────────┘
                    │
        ┌───────────┴───────────┐
        │   UI Components       │
        │  ┌─────────────────┐  │
        │  │  Shadcn/ui      │  │  ← Base components
        │  │  Button, Card,  │  │  ← Design system
        │  │  Input, etc.    │  │
        │  └─────────────────┘  │
        └───────────┬───────────┘
                    │
        ┌───────────┴───────────┐
        │   Services Layer      │
        │  ┌─────────────────┐  │
        │  │ scholarshipAPI  │  │  ← API abstraction
        │  └─────────────────┘  │
        └───────────┬───────────┘
                    │
        ┌───────────┴───────────┐
        │   Data Storage        │
        │  ┌─────────────────┐  │
        │  │  localStorage   │  │  ← Persistence
        │  └─────────────────┘  │
        └───────────────────────┘
```

---

## Data Flow Architecture

```
User Action
    ↓
Component Event Handler
    ↓
Context Action (login, addApp, etc.)
    ↓
Update Context State
    ↓
Trigger useEffect
    ↓
Save to localStorage
    ↓
Re-render Components
    ↓
Update UI
```

### Example: User Login Flow

```
1. User clicks "Student Demo"
   └→ AuthFormUpdated component

2. handleDemoLogin() called
   └→ Gets user from AuthContext.users

3. login() function called
   └→ Updates AuthContext state
   └→ isAuthenticated = true
   └→ userData = user object

4. useEffect in AuthContext triggers
   └→ Saves to localStorage('scholartrack_auth')

5. App.tsx re-renders
   └→ Checks isAuthenticated
   └→ Shows <Layout> instead of login

6. React Router navigates
   └→ Redirects to /dashboard

7. Dashboard component mounts
   └→ Reads from ScholarshipContext
   └→ Displays user data
```

---

## Folder Structure Explained

```
src/
│
├── main.tsx                     # React app initialization
│   └── Renders App component
│
├── App.tsx                      # Main application component
│   ├── Router setup
│   ├── Context providers wrapper
│   └── Route definitions
│
├── components/                  # UI Components
│   │
│   ├── Layout.tsx              # App shell (header, nav, content area)
│   │   ├── Header with logo
│   │   ├── User dropdown
│   │   ├── Theme toggle
│   │   └── Navigation tabs
│   │
│   ├── auth-form-updated.tsx   # Login/Register form
│   │   ├── Login tab
│   │   ├── Register tab
│   │   ├── Form validation
│   │   └── Demo account buttons
│   │
│   ├── dashboard-stats.tsx     # Statistics cards
│   │   ├── Total applications
│   │   ├── Success rate
│   │   ├── Awards total
│   │   └── Quick actions
│   │
│   ├── scholarship-search.tsx  # Search interface
│   │   ├── Search input
│   │   ├── Advanced filters
│   │   ├── Results grid
│   │   └── Filter management
│   │
│   ├── application-tracker.tsx # Application list
│   │   ├── Status badges
│   │   ├── Progress bars
│   │   ├── Document tracking
│   │   └── Action buttons
│   │
│   ├── scholarship-card.tsx    # Individual scholarship
│   │   ├── Title & organization
│   │   ├── Amount & deadline
│   │   ├── Requirements
│   │   └── Apply button
│   │
│   └── ui/                     # Shadcn base components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── ... (40+ components)
│
├── contexts/                    # State Management
│   │
│   ├── AuthContext.tsx         # Authentication state
│   │   ├── isAuthenticated
│   │   ├── userData
│   │   ├── users array
│   │   ├── login()
│   │   ├── logout()
│   │   ├── register()
│   │   └── useAuth() hook
│   │
│   ├── ScholarshipContext.tsx  # Data state
│   │   ├── scholarships array
│   │   ├── applications array
│   │   ├── addApplication()
│   │   ├── updateApplication()
│   │   ├── deleteApplication()
│   │   └── useScholarships() hook
│   │
│   └── ThemeContext.tsx        # Theme state
│       ├── theme ('light' | 'dark')
│       ├── toggleTheme()
│       └── useTheme() hook
│
├── hooks/                       # Custom Hooks
│   │
│   ├── useDebounce.ts          # Debounce values
│   │   └── Used for search optimization
│   │
│   └── useLocalStorage.ts      # localStorage helper
│       └── Sync state with storage
│
├── pages/                       # Route Pages
│   │
│   ├── Dashboard.tsx           # Main dashboard
│   │   ├── Stats overview
│   │   ├── Upcoming deadlines
│   │   ├── Recent activity
│   │   └── Recommendations
│   │
│   ├── SearchPage.tsx          # Scholarship search
│   │   ├── Search component
│   │   └── Filter integration
│   │
│   ├── ApplicationsPage.tsx    # Application management
│   │   ├── Application list
│   │   └── Tracker component
│   │
│   └── ProfilePage.tsx         # User profile
│       ├── Personal info
│       ├── Academic details
│       └── Contact info
│
├── services/                    # API Layer
│   │
│   └── scholarshipAPI.ts       # API service
│       ├── fetchScholarships()
│       ├── submitApplication()
│       ├── uploadDocument()
│       ├── fetchUserStats()
│       └── apiCall() generic wrapper
│
└── styles/                      # Styling
    │
    └── globals.css             # Global styles
        ├── CSS variables (colors, spacing)
        ├── Dark mode definitions
        ├── Typography rules
        └── Tailwind base styles
```

---

## Component Hierarchy

```
App
├── ThemeProvider
│   └── AuthProvider
│       └── ScholarshipProvider
│           └── Router
│               ├── Route: /login
│               │   └── AuthFormUpdated
│               │
│               ├── Route: /dashboard (protected)
│               │   └── Layout
│               │       └── Dashboard
│               │           ├── DashboardStats
│               │           ├── Card (upcoming deadlines)
│               │           ├── Card (recent activity)
│               │           └── Card (recommendations)
│               │
│               ├── Route: /search (protected)
│               │   └── Layout
│               │       └── SearchPage
│               │           └── ScholarshipSearch
│               │               └── ScholarshipCard (multiple)
│               │
│               ├── Route: /applications (protected)
│               │   └── Layout
│               │       └── ApplicationsPage
│               │           └── ApplicationTracker
│               │               └── Card (per application)
│               │
│               └── Route: /profile (protected)
│                   └── Layout
│                       └── ProfilePage
│                           └── Card (profile info)
```

---

## State Management Flow

### AuthContext

```javascript
// State
{
  isAuthenticated: boolean,
  userData: {
    email: string,
    firstName: string,
    lastName: string,
    role: 'student' | 'admin',
    ...
  },
  users: Array<User>
}

// Actions
login(email, password, user)
logout()
register(userData, password)

// Persistence
useEffect → localStorage.setItem('scholartrack_auth')
useEffect → localStorage.getItem('scholartrack_auth') on mount
```

### ScholarshipContext

```javascript
// State
{
  scholarships: Array<Scholarship>,
  applications: Array<Application>,
  isLoading: boolean
}

// Actions
addApplication(app)
updateApplication(id, updates)
deleteApplication(id)
getApplicationById(id)

// Persistence
useEffect → localStorage.setItem('scholartrack_applications')
useEffect → localStorage.getItem('scholartrack_applications') on mount
```

### ThemeContext

```javascript
// State
{
  theme: 'light' | 'dark'
}

// Actions
toggleTheme()

// Persistence
useEffect → localStorage.setItem('scholartrack_theme')
useEffect → document.documentElement.classList.toggle('dark')
```

---

## Routing Structure

```
Routes
├── /login
│   ├── Public route
│   ├── Shows: AuthFormUpdated
│   └── Redirects to /dashboard if authenticated
│
├── /dashboard
│   ├── Protected route
│   ├── Shows: Layout → Dashboard
│   └── Redirects to /login if not authenticated
│
├── /search
│   ├── Protected route
│   ├── Shows: Layout → SearchPage
│   └── Redirects to /login if not authenticated
│
├── /applications
│   ├── Protected route
│   ├── Shows: Layout → ApplicationsPage
│   └── Redirects to /login if not authenticated
│
├── /profile
│   ├── Protected route
│   ├── Shows: Layout → ProfilePage
│   └── Redirects to /login if not authenticated
│
├── /
│   └── Redirects to: /dashboard
│
└── * (catch all)
    └── Redirects to: /dashboard
```

### PrivateRoute Component

```typescript
function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();
  
  return isAuthenticated 
    ? children 
    : <Navigate to="/login" />;
}
```

---

## API Service Architecture

```
Component
    ↓
Service Function (scholarshipAPI.ts)
    ↓
API Call (fetch/axios)
    ↓
Response Processing
    ↓
Error Handling
    ↓
Return to Component
```

### Example API Flow

```javascript
// 1. Component calls service
const scholarships = await fetchScholarships({ category: 'STEM' });

// 2. Service makes API call
async function fetchScholarships(params) {
  try {
    // 3. Call external API
    const response = await fetch('/api/scholarships', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params)
    });
    
    // 4. Process response
    const data = await response.json();
    
    // 5. Return to component
    return { data, status: 200, message: 'Success' };
    
  } catch (error) {
    // 6. Handle errors
    console.error('API Error:', error);
    return { data: [], status: 500, message: error.message };
  }
}
```

---

## localStorage Structure

```javascript
// scholartrack_auth
{
  isAuthenticated: true,
  userData: {
    email: "arjun.sharma@iit.ac.in",
    firstName: "Arjun",
    lastName: "Sharma",
    role: "student"
  }
}

// scholartrack_users
[
  {
    email: "arjun.sharma@iit.ac.in",
    password: "password123",
    firstName: "Arjun",
    ...
  },
  ...
]

// scholartrack_applications
[
  {
    id: "1",
    scholarshipId: "1",
    status: "under_review",
    completionPercentage: 100,
    ...
  },
  ...
]

// scholartrack_theme
"dark" or "light"
```

---

## Performance Optimization

### Code Splitting

```
Route-based splitting:
├── /login → AuthFormUpdated (lazy loaded)
├── /dashboard → Dashboard (lazy loaded)
├── /search → SearchPage (lazy loaded)
├── /applications → ApplicationsPage (lazy loaded)
└── /profile → ProfilePage (lazy loaded)
```

### Debouncing

```javascript
// Search input optimization
const searchTerm = useDebounce(inputValue, 500);

// Only triggers API call after 500ms of no typing
useEffect(() => {
  if (searchTerm) {
    fetchResults(searchTerm);
  }
}, [searchTerm]);
```

### Memoization (Future)

```javascript
// Expensive calculations
const filteredScholarships = useMemo(() => {
  return scholarships.filter(/* ... */);
}, [scholarships, filters]);

// Callback optimization
const handleApply = useCallback((id) => {
  /* ... */
}, [dependencies]);
```

---

## Security Considerations

### Current Implementation

1. **Client-side only** - No sensitive data
2. **localStorage** - User data persisted locally
3. **No real passwords** - Demo/development only

### Production Recommendations

1. **Backend Integration**
   - Move authentication to server
   - Use JWT tokens
   - Hash passwords with bcrypt

2. **HTTPS Only**
   - Enforce secure connections
   - Use environment variables

3. **Input Validation**
   - Server-side validation
   - Sanitize user inputs
   - Prevent XSS attacks

4. **Rate Limiting**
   - Limit API requests
   - Prevent brute force

---

## Build & Deployment

### Development

```bash
npm run dev
# Starts Vite dev server
# Hot Module Replacement enabled
# Source maps included
```

### Production Build

```bash
npm run build
# TypeScript compilation
# Vite bundling
# CSS optimization
# Asset minification
# Output: /dist folder
```

### Deployment Targets

```
├── Vercel (Recommended)
│   ├── Automatic builds
│   ├── CDN distribution
│   └── Zero config

├── Netlify
│   ├── Drag-and-drop
│   ├── Git integration
│   └── Custom domains

└── GitHub Pages
    ├── Free hosting
    ├── Git-based deployment
    └── Static sites only
```

---

## Testing Strategy (Future)

```
Testing Pyramid:
    ┌─────────┐
    │   E2E   │  ← Cypress (user flows)
    ├─────────┤
    │ Integr. │  ← React Testing Library
    ├─────────┤
    │  Unit   │  ← Jest (functions, hooks)
    └─────────┘
```

---

## Monitoring & Analytics (Future)

```
Production Monitoring:
├── Error Tracking (Sentry)
├── Analytics (Google Analytics)
├── Performance (Lighthouse CI)
└── Uptime (StatusCake)
```

---

## Contributing Workflow

```
1. Fork repository
2. Create feature branch
3. Make changes
4. Test locally
5. Commit with meaningful message
6. Push to fork
7. Create pull request
8. Code review
9. Merge to main
```

---

## Version Control

```
Git Workflow:
├── main (production)
├── develop (staging)
└── feature/* (development)
    ├── feature/add-charts
    ├── feature/email-verification
    └── bugfix/login-issue
```

---

This architecture supports:
✅ **Scalability** - Easy to add features
✅ **Maintainability** - Clean code organization
✅ **Testability** - Modular components
✅ **Performance** - Optimized rendering
✅ **Security** - Best practices ready

See other docs for implementation details!
