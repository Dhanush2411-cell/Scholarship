# 💻 Complete VSCode Setup Guide

## Quick Start (5 Minutes)

### Step 1: Reorganize Files

**Windows Users:**
```bash
# Double-click this file in File Explorer:
reorganize-files.bat
```

**Mac/Linux Users:**
```bash
# Run this in terminal:
chmod +x reorganize-files.sh
./reorganize-files.sh
```

**Manual Method (All Platforms):**
```bash
# In VSCode terminal (Ctrl+` or Cmd+`):
mkdir src
mv App.tsx src/
mv components src/
mv contexts src/
mv hooks src/
mv pages src/
mv services src/
mv styles src/
```

---

### Step 2: Install Dependencies

Open VSCode terminal (`Ctrl+`` or `Cmd+``) and run:

```bash
npm install
```

Wait for installation to complete (1-2 minutes).

---

### Step 3: Start Development Server

```bash
npm run dev
```

You should see:
```
VITE v5.1.4  ready in 500 ms

➜  Local:   http://localhost:5173/
```

---

### Step 4: Open in Browser

Click the link or go to: **http://localhost:5173**

You should see the **ScholarTrack India** login page! 🎉

---

## Detailed Setup Instructions

### Prerequisites Check

Make sure you have installed:
- ✅ **Node.js** (v16 or higher) - [Download](https://nodejs.org)
- ✅ **VSCode** - [Download](https://code.visualstudio.com)
- ✅ **Git** (optional but recommended) - [Download](https://git-scm.com)

Check versions:
```bash
node --version    # Should be v16+ (e.g., v18.17.0)
npm --version     # Should be v8+ (e.g., v9.6.7)
```

---

## Complete File Structure After Reorganization

After running the reorganization script, your structure should look like this:

```
scholartrack-india/
│
├── src/                              ✅ All source code here
│   ├── main.tsx                      ✅ React entry point
│   ├── App.tsx                       ✅ Main component
│   ├── components/                   ✅ UI components
│   ├── contexts/                     ✅ Context providers
│   ├── hooks/                        ✅ Custom hooks
│   ├── pages/                        ✅ Page components
│   ├── services/                     ✅ API services
│   └── styles/                       ✅ CSS files
│
├── node_modules/                     📦 Dependencies (after npm install)
├── dist/                            📦 Build output (after npm run build)
│
├── index.html                        ✅ HTML template
├── package.json                      ✅ Project config
├── vite.config.ts                    ✅ Vite config
├── tsconfig.json                     ✅ TypeScript config
│
├── README.md                         📄 Documentation
├── SETUP_INSTRUCTIONS.md             📄 This guide
└── reorganize-files.sh/.bat          🔧 Helper scripts
```

---

## VSCode Configuration

### 1. Install Recommended Extensions

Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac) and type "Extensions"

Install these:

1. **ES7+ React/Redux snippets**
   - ID: `dsznajder.es7-react-js-snippets`
   - Shortcut: Type `rafce` for React component template

2. **Tailwind CSS IntelliSense**
   - ID: `bradlc.vscode-tailwindcss`
   - Auto-complete for Tailwind classes

3. **TypeScript Import Organizer**
   - ID: `mike-co.import-sorter`
   - Clean up imports

4. **Error Lens**
   - ID: `usernamehw.errorlens`
   - See errors inline

### Quick Install Command:
```bash
code --install-extension dsznajder.es7-react-js-snippets
code --install-extension bradlc.vscode-tailwindcss
code --install-extension usernamehw.errorlens
```

---

### 2. VSCode Settings

Create `.vscode/settings.json` in your project root:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.tabSize": 2,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "files.associations": {
    "*.css": "tailwindcss"
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"]
  ]
}
```

---

## Running the Application

### Development Mode

```bash
npm run dev
```

This starts the dev server with:
- ✅ Hot Module Replacement (instant updates)
- ✅ TypeScript checking
- ✅ Error overlay
- ✅ Fast refresh

### Build for Production

```bash
npm run build
```

This creates optimized files in `/dist` folder.

### Preview Production Build

```bash
npm run preview
```

Test the production build locally.

---

## Testing in VSCode

### 1. Test Authentication

**Demo Account Login:**
1. Start dev server: `npm run dev`
2. Open http://localhost:5173
3. Click **"Student Demo"** button
4. Should auto-login and show dashboard

**Register New Account:**
1. Click **"Register"** tab
2. Fill all fields (use any email format)
3. Click **"Create Account"**
4. Should create account and auto-login

### 2. Test Navigation

Click through all tabs:
- 🏆 Dashboard
- 🔍 Find Scholarships  
- 📝 My Applications
- 👤 Profile

URL should change, content should update.

### 3. Test Dark Mode

- Click **moon/sun icon** in header
- Theme should toggle
- Refresh page
- Theme should persist

---

## Troubleshooting in VSCode

### Problem 1: "Cannot find module" errors

**Solution:**
1. Check file is in `/src` directory
2. Check import paths are correct
3. Restart TypeScript server:
   - Press `Ctrl+Shift+P`
   - Type: "TypeScript: Restart TS Server"

### Problem 2: Port already in use

**Solution:**
```bash
# Stop the server (Ctrl+C in terminal)
# Kill the process on port 5173:
npx kill-port 5173

# Or use a different port:
npm run dev -- --port 3000
```

### Problem 3: Tailwind classes not working

**Solution:**
1. Check `postcss.config.js` exists in root
2. Restart dev server
3. Clear browser cache
4. Check `globals.css` is imported in `main.tsx`

### Problem 4: React Router not working

**Solution:**
```bash
# Reinstall dependencies
npm install react-router-dom
npm run dev
```

### Problem 5: TypeScript errors

**Solution:**
1. Open VSCode command palette (`Ctrl+Shift+P`)
2. Type: "TypeScript: Restart TS Server"
3. Check `tsconfig.json` exists
4. Run: `npm run build` to see all errors

---

## VSCode Keyboard Shortcuts

### Essential Shortcuts:

| Action | Windows/Linux | Mac |
|--------|--------------|-----|
| Open Terminal | `` Ctrl+` `` | `` Cmd+` `` |
| Command Palette | `Ctrl+Shift+P` | `Cmd+Shift+P` |
| Quick File Open | `Ctrl+P` | `Cmd+P` |
| Find in Files | `Ctrl+Shift+F` | `Cmd+Shift+F` |
| Format Document | `Shift+Alt+F` | `Shift+Option+F` |
| Go to Definition | `F12` | `F12` |
| Rename Symbol | `F2` | `F2` |
| Multi-cursor | `Alt+Click` | `Option+Click` |

---

## VSCode Debug Configuration

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}/src"
    }
  ]
}
```

Now you can debug in VSCode by pressing `F5`.

---

## Project Commands Reference

### Development
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Dependencies
```bash
npm install                    # Install all dependencies
npm install <package>          # Install specific package
npm install --force            # Force reinstall all
npm update                     # Update dependencies
```

### Cleaning
```bash
rm -rf node_modules package-lock.json
npm install                    # Fresh install
```

---

## Browser DevTools

### Testing Checklist:

Open browser DevTools (`F12`) and check:

1. **Console Tab**
   - ✅ No errors (red messages)
   - ✅ Context logs visible

2. **Network Tab**
   - ✅ All resources loading (200 status)
   - ✅ No failed requests

3. **Application Tab → LocalStorage**
   - ✅ `scholartrack_auth` - User session
   - ✅ `scholartrack_users` - User database
   - ✅ `scholartrack_theme` - Theme preference
   - ✅ `scholartrack_applications` - Applications

4. **React DevTools** (Install extension)
   - ✅ See component tree
   - ✅ Inspect props and state
   - ✅ Check context values

---

## Demo Accounts

Use these to test:

### Student Account
```
Email: arjun.sharma@iit.ac.in
Password: password123
```

### Admin Account
```
Email: admin@scholartrack.in
Password: admin123
```

---

## Success Checklist

Before moving forward, verify:

- [ ] `npm install` completed without errors
- [ ] `npm run dev` starts successfully
- [ ] Browser opens to http://localhost:5173
- [ ] Login page displays correctly
- [ ] Demo login works
- [ ] All 4 tabs navigate correctly
- [ ] Dark mode toggles
- [ ] No console errors
- [ ] TypeScript compiles (`npm run build`)

---

## Next Steps After Setup

1. **Explore the Code**
   - Start with `src/App.tsx`
   - Review context files in `src/contexts/`
   - Check page components in `src/pages/`

2. **Customize Content**
   - Edit scholarships in `src/contexts/ScholarshipContext.tsx`
   - Update branding in components
   - Modify styles in `src/styles/globals.css`

3. **Test All Features**
   - Authentication flow
   - Search and filters
   - Application tracking
   - Profile management

4. **Deploy**
   - See deployment instructions in `README.md`
   - Use Vercel, Netlify, or GitHub Pages

---

## Getting Help

### Documentation Files:
- **SETUP_INSTRUCTIONS.md** - Detailed setup guide
- **QUICK_START.md** - 5-minute quick start
- **FEATURES.md** - Complete feature documentation
- **RUBRIC_ASSESSMENT.md** - Grading rubric details
- **README.md** - Main project documentation

### Common Issues:
1. Check all files are in `/src`
2. Run `npm install` again
3. Clear browser cache
4. Restart dev server
5. Restart VSCode

### Still Stuck?
- Check terminal for error messages
- Check browser console for errors
- Review file structure matches expected layout
- Verify Node.js version is 16+

---

## VSCode Tips for React Development

### 1. Code Snippets

Type these shortcuts:

- `rafce` → React Arrow Function Component Export
- `useState` → Auto-import useState
- `useEffect` → Auto-import useEffect
- `log` → console.log()

### 2. Auto-import

Type a component name, VSCode will suggest auto-import:
```typescript
// Type: Button
// VSCode suggests: import { Button } from './components/ui/button'
```

### 3. Quick Fix

Hover over error → Click lightbulb 💡 → See fixes

### 4. Refactoring

- Right-click → Refactor → Extract to function/constant
- `F2` to rename across all files

---

## Performance Monitoring

### In Browser DevTools:

1. **Lighthouse Tab**
   - Run audit
   - Target: 90+ score

2. **Performance Tab**
   - Record page load
   - Check for slow operations

3. **React DevTools → Profiler**
   - Record interactions
   - Find slow components

---

## Production Checklist

Before deploying:

- [ ] All features working
- [ ] No console errors
- [ ] No TypeScript errors (`npm run build`)
- [ ] All tests pass
- [ ] Responsive on mobile
- [ ] Dark mode works
- [ ] Data persists correctly
- [ ] Good Lighthouse score (90+)

---

## Congratulations! 🎉

Your development environment is now set up and ready!

You can now:
- ✅ Develop features
- ✅ Test locally
- ✅ Debug issues
- ✅ Build for production
- ✅ Deploy to hosting

**Happy Coding!** 🚀

---

For more information, see:
- Main README: `README.md`
- Features: `FEATURES.md`
- Rubric: `RUBRIC_ASSESSMENT.md`
