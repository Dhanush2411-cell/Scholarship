# 🚀 Complete Setup Instructions for VSCode

## Current File Structure Issue

Your files are currently in the root directory, but Vite expects them in a `/src` folder. Follow these steps to fix the structure.

---

## Option 1: Automated Fix (Recommended)

### Step 1: Create the correct folder structure

The files should be organized like this:

```
project-root/
├── src/
│   ├── App.tsx                    (move from root)
│   ├── main.tsx                   (already created)
│   ├── components/                (move from root)
│   ├── contexts/                  (move from root)
│   ├── hooks/                     (move from root)
│   ├── pages/                     (move from root)
│   ├── services/                  (move from root)
│   └── styles/                    (move from root)
├── public/                        (create new)
├── index.html                     (already in root - correct)
├── package.json                   (already in root - correct)
├── vite.config.ts                 (already in root - correct)
├── tsconfig.json                  (already in root - correct)
└── README.md                      (documentation files stay in root)
```

---

## Step 2: Move Files to `/src` Directory

### Manual Method (if you prefer):

1. Create a `/src` folder if it doesn't exist
2. Move these folders INTO `/src`:
   - `/components` → `/src/components`
   - `/contexts` → `/src/contexts`
   - `/hooks` → `/src/hooks`
   - `/pages` → `/src/pages`
   - `/services` → `/src/services`
   - `/styles` → `/src/styles`
3. Move `/App.tsx` → `/src/App.tsx`

### Command Line Method (faster):

```bash
# Create src directory if it doesn't exist
mkdir -p src

# Move folders to src
mv components src/
mv contexts src/
mv hooks src/
mv pages src/
mv services src/
mv styles src/
mv App.tsx src/

# Verify structure
ls -la src/
```

---

## Step 3: Install Dependencies

Open your terminal in VSCode (Terminal → New Terminal) and run:

```bash
# Install all dependencies
npm install

# Or if you prefer yarn
yarn install
```

This will install:
- React 18.3
- React Router 6.22
- TypeScript 5.3
- Tailwind CSS 4.0
- Vite 5.1
- All other dependencies

---

## Step 4: Start Development Server

```bash
npm run dev
```

You should see:

```
  VITE v5.1.4  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

---

## Step 5: Open in Browser

1. Open your browser
2. Go to: `http://localhost:5173`
3. You should see the login page

---

## Step 6: Test the Application

### Test Authentication:

**Option A - Demo Account:**
- Click "Student Demo" button
- Should auto-login and redirect to dashboard

**Option B - Register New Account:**
- Click "Register" tab
- Fill in all fields
- Click "Create Account"

### Test Navigation:
- Click through all 4 tabs (Dashboard, Search, Applications, Profile)
- URLs should change
- Content should update

### Test Dark Mode:
- Click moon/sun icon in header
- Theme should toggle
- Refresh page - theme should persist

---

## Common Issues & Fixes

### Issue 1: "Cannot find module" errors

**Fix:** Make sure all files are in `/src` directory

```bash
# Check your structure
ls -la src/components
ls -la src/contexts
ls -la src/pages
```

### Issue 2: Import path errors

**Fix:** All imports should be relative to `/src`:

```typescript
// Correct imports in src/App.tsx
import { AuthProvider } from './contexts/AuthContext'
import { Dashboard } from './pages/Dashboard'
import { Layout } from './components/Layout'
```

### Issue 3: Tailwind not working

**Fix:** Make sure `postcss.config.js` exists in root:

```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

### Issue 4: React Router errors

**Fix:** Make sure `react-router-dom` is installed:

```bash
npm install react-router-dom
```

### Issue 5: TypeScript errors

**Fix:** Run type check:

```bash
npm run build
```

This will show any TypeScript errors that need fixing.

---

## Verification Checklist

Before proceeding, verify:

- [ ] All files are in `/src` directory (except config files)
- [ ] `package.json` exists in root
- [ ] `index.html` exists in root
- [ ] `npm install` completed successfully
- [ ] `npm run dev` starts without errors
- [ ] Browser shows login page at localhost:5173
- [ ] No console errors in browser DevTools

---

## Quick Test Script

Run this to verify everything works:

```bash
# 1. Check structure
echo "Checking folder structure..."
ls -la src/

# 2. Install dependencies
echo "Installing dependencies..."
npm install

# 3. Type check
echo "Running TypeScript check..."
npm run build

# 4. Start dev server
echo "Starting dev server..."
npm run dev
```

---

## File Structure Reference

Here's the EXACT structure you should have:

```
scholartrack-india/
│
├── src/
│   ├── main.tsx                       ✅ Entry point
│   ├── App.tsx                        ✅ Main app component
│   │
│   ├── components/
│   │   ├── Layout.tsx                 ✅ Layout wrapper
│   │   ├── auth-form-updated.tsx      ✅ Auth component
│   │   ├── dashboard-stats.tsx        ✅ Dashboard stats
│   │   ├── scholarship-search.tsx     ✅ Search component
│   │   ├── application-tracker.tsx    ✅ Application tracker
│   │   ├── scholarship-card.tsx       ✅ Scholarship card
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx  ✅ Image component
│   │   └── ui/                        ✅ Shadcn components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       └── ... (all UI components)
│   │
│   ├── contexts/
│   │   ├── AuthContext.tsx            ✅ Auth state
│   │   ├── ScholarshipContext.tsx     ✅ Scholarship state
│   │   └── ThemeContext.tsx           ✅ Theme state
│   │
│   ├── hooks/
│   │   ├── useDebounce.ts             ✅ Debounce hook
│   │   └── useLocalStorage.ts         ✅ localStorage hook
│   │
│   ├── pages/
│   │   ├── Dashboard.tsx              ✅ Dashboard page
│   │   ├── SearchPage.tsx             ✅ Search page
│   │   ├── ApplicationsPage.tsx       ✅ Applications page
│   │   └── ProfilePage.tsx            ✅ Profile page
│   │
│   ├── services/
│   │   └── scholarshipAPI.ts          ✅ API service
│   │
│   └── styles/
│       └── globals.css                ✅ Global styles
│
├── public/                            (optional - for static assets)
│
├── index.html                         ✅ HTML entry point
├── package.json                       ✅ Dependencies
├── vite.config.ts                     ✅ Vite config
├── tsconfig.json                      ✅ TypeScript config
├── tsconfig.node.json                 ✅ TypeScript node config
├── postcss.config.js                  ✅ PostCSS config
├── eslint.config.js                   ✅ ESLint config
├── .gitignore                         ✅ Git ignore
│
├── README.md                          📄 Documentation
├── FEATURES.md                        📄 Documentation
├── RUBRIC_ASSESSMENT.md               📄 Documentation
├── QUICK_START.md                     📄 Documentation
└── SETUP_INSTRUCTIONS.md              📄 This file
```

---

## VS Code Recommended Extensions

Install these for better development experience:

1. **ES7+ React/Redux/React-Native snippets** (dsznajder.es7-react-js-snippets)
2. **Tailwind CSS IntelliSense** (bradlc.vscode-tailwindcss)
3. **ESLint** (dbaeumer.vscode-eslint)
4. **Prettier** (esbenp.prettier-vscode)
5. **TypeScript Import Sorter** (mike-co.import-sorter)

Install command:
```bash
code --install-extension dsznajder.es7-react-js-snippets
code --install-extension bradlc.vscode-tailwindcss
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
```

---

## VS Code Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"],
    ["cx\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ]
}
```

---

## Testing After Setup

### 1. Test Authentication Flow

```bash
# Open browser to http://localhost:5173
# Click "Student Demo"
# Should redirect to /dashboard
# Check console for no errors
```

### 2. Test Navigation

```bash
# Click each tab: Dashboard, Search, Applications, Profile
# URL should change
# Content should load
```

### 3. Test Dark Mode

```bash
# Click moon icon in header
# Page should switch to dark theme
# Refresh page
# Theme should persist
```

### 4. Test Search

```bash
# Go to Search tab
# Type in search box
# Results should filter in real-time
# Click "Filters"
# Try different filter combinations
```

### 5. Test Data Persistence

```bash
# Register new account
# Logout
# Login with new account
# Data should persist
```

---

## Build for Production

When ready to deploy:

```bash
# Build the project
npm run build

# Preview production build
npm run preview
```

Build output will be in `/dist` folder.

---

## Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Production deployment
vercel --prod
```

---

## Need Help?

### Check These First:
1. All files in `/src` directory?
2. `npm install` completed?
3. No errors in terminal?
4. No errors in browser console?

### Common Commands:
```bash
npm run dev          # Start development
npm run build        # Build for production
npm run preview      # Preview production build
npm install          # Install dependencies
npm install --force  # Force reinstall dependencies
```

### Still Having Issues?

1. Delete `node_modules` and `package-lock.json`
2. Run `npm install` again
3. Clear browser cache
4. Restart VS Code
5. Restart dev server

---

## Success Indicators

You'll know setup is successful when:

✅ `npm run dev` starts without errors
✅ Browser opens to http://localhost:5173
✅ Login page displays correctly
✅ Demo login works
✅ Navigation between pages works
✅ Dark mode toggle works
✅ No console errors
✅ TypeScript compiles without errors

---

## Next Steps After Successful Setup

1. ✅ Test all features
2. ✅ Customize content (scholarships, text, etc.)
3. ✅ Add your branding
4. ✅ Deploy to Vercel/Netlify
5. ✅ Share repository link
6. ✅ Submit for grading

---

**Your project is now ready for development! 🎉**

For detailed feature documentation, see:
- `FEATURES.md` - Complete feature list
- `RUBRIC_ASSESSMENT.md` - Rubric scoring
- `QUICK_START.md` - Quick start guide
- `README.md` - Main documentation
