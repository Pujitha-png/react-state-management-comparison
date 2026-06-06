# Setup Guide - React State Management Comparison

## Prerequisites

Ensure you have the following installed on your system:

- **Node.js**: v18 or higher (download from https://nodejs.org/)
- **npm**: v9 or higher (comes with Node.js)
- **Git**: For version control
- **Docker** & **Docker Compose**: (optional, for containerized deployment)
- **React DevTools Extension**: For profiling (install from your browser's extension store)

Verify installations:
```bash
node --version  # Should be v18+
npm --version   # Should be v9+
```

## Project Structure Overview

```
react-state-management-comparison/
├── context-version/
│   ├── naive/              # Single context provider (performance issues)
│   └── optimized/          # Split contexts (optimized)
├── zustand-version/        # Zustand implementation
├── redux-version/          # Redux Toolkit implementation
├── profiling/              # Profiler screenshots go here
├── bundle-analysis/        # Bundle analysis screenshots go here
├── RESULTS.md              # Benchmark results and analysis
├── README.md               # Project overview
├── .env.example            # Environment variables template
├── Dockerfile              # Docker configuration
├── docker-compose.yml      # Docker Compose configuration
└── nginx.conf              # Nginx configuration
```

## Quick Start

### Option 1: Run Individual Implementations

#### 1. Context API (Naive Version)
```bash
cd context-version/naive
npm install
npm run dev
# Open http://localhost:5173
```

#### 2. Context API (Optimized Version)
```bash
cd context-version/optimized
npm install
npm run dev
# Open http://localhost:5174
```

#### 3. Zustand Version
```bash
cd zustand-version
npm install
npm run dev
# Open http://localhost:5175
```

#### 4. Redux Toolkit Version
```bash
cd redux-version
npm install
npm run dev
# Open http://localhost:5176
```

### Option 2: Run with Docker

Build and run the Redux Toolkit version (recommended for production):
```bash
# Build and start the container
docker-compose up --build

# Application will be available at http://localhost:3000

# In another terminal, check container status
docker-compose ps

# View logs
docker-compose logs -f shopping-cart

# Stop the container
docker-compose down
```

## Profiling Your Application

### React DevTools Profiler Setup

1. **Install React DevTools Extension**
   - Chrome: https://chrome.google.com/webstore (search "React DevTools")
   - Firefox: https://addons.mozilla.org (search "React DevTools")
   - Edge: Available in Microsoft Edge Add-ons

2. **Run an implementation** (e.g., Zustand):
   ```bash
   cd zustand-version
   npm install
   npm run dev
   ```

3. **Open React DevTools**
   - Open your browser's Developer Tools (F12 or Right-click → Inspect)
   - Go to the "React DevTools" tab (or look for the React icon)
   - Find the "Profiler" tab

4. **Start Profiling**
   - Check the checkbox: "Record why each component rendered"
   - Click the blue circle (Start profiling)
   - Perform your test action (click "Add to Cart" 10 times on the first product)
   - Click the red circle (Stop profiling)

5. **Analyze Results**
   - Look at the flame graph visualization
   - Hover over components to see:
     - Number of renders
     - Render duration
     - Why it re-rendered
   - Compare between implementations

### Test Sequence

For consistent benchmarking, follow this exact sequence:

1. Open the application in development mode
2. Open React DevTools Profiler
3. Check "Record why each component rendered"
4. Click "Start Profiling"
5. **Sequential action**: Click "Add to Cart" on the **first product exactly 10 times** as fast as you can
6. Click "Stop Profiling"
7. Take screenshots of the resulting flame graph
8. Note the total render count and which components re-rendered

## Building for Production

### Build Individual Implementations

```bash
# Build Zustand version
cd zustand-version
npm install
npm run build

# Build Redux Toolkit version
cd redux-version
npm install
npm run build

# View built files
ls -la dist/
```

### Analyze Bundle Size

After building, generate bundle analysis:

```bash
cd zustand-version
npm run analyze
# Open stats.html in your browser
```

Key metrics to record:
- Total gzipped bundle size
- Library sizes (zustand, @reduxjs/toolkit, react-redux)
- Percentage growth from baseline

## Understanding the Code

### Context API (Naive)
- **Key file**: `src/AppContext.jsx`
- **Problem**: Single context holds all state
- **Result**: All components re-render on any state change

### Context API (Optimized)
- **Key files**: `src/contexts/CartContext.jsx`, `src/contexts/UserContext.jsx`, `src/contexts/UIContext.jsx`
- **Solution**: Split contexts by domain
- **Result**: Components only re-render when their specific context changes

### Zustand
- **Key file**: `src/store/useAppStore.js`
- **Approach**: Selector-based subscriptions
- **Result**: Only components whose selected data changed re-render

### Redux Toolkit
- **Key files**: 
  - `src/store/index.js` (store configuration)
  - `src/store/cartSlice.js`, `src/store/userSlice.js`, `src/store/uiSlice.js`
- **Approach**: Slice-based reducers with action creators
- **Result**: Efficient re-renders + powerful DevTools integration

## Render Counter Feature

Each implementation includes built-in render counters on key components:

- **Header**
- **ProductListPage**
- **ProductCard**
- **CartSidebar**
- **CartItem**

These counters display in development mode only and show how many times each component has rendered.

**Example**: When you add an item to cart and the render count changes from 12 to 15, the component rendered 3 times for that action.

## Comparing Render Counts

Create a table like this while testing:

| Component | Context (Naive) | Context (Split) | Zustand | Redux |
|-----------|---|---|---|---|
| Header | ___ | ___ | ___ | ___ |
| ProductListPage | ___ | ___ | ___ | ___ |
| ProductCard | ___ | ___ | ___ | ___ |
| CartSidebar | ___ | ___ | ___ | ___ |
| CartItem | ___ | ___ | ___ | ___ |
| **Total** | ___ | ___ | ___ | ___ |

## Debugging & Troubleshooting

### Issue: Vite dev server won't start

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev

# If still fails, check if port is already in use
lsof -i :5173  # Check port
# Kill process: kill -9 <PID>
```

### Issue: Redux DevTools not showing

1. Ensure you have Redux DevTools browser extension installed
2. Check that Redux DevTools extension is enabled
3. Look for the Redux icon in your browser toolbar
4. Refresh the page

### Issue: App looks broken or unstyled

```bash
# Force rebuild
rm -rf dist
npm run build
npm run preview
```

### Issue: Performance seems off

- Disable browser extensions (except React DevTools)
- Use Chrome's incognito mode to avoid other tabs consuming resources
- Close other applications
- Use a consistent test procedure for fair comparison

## Environment Variables

The `.env.example` file shows available environment variables. You can create a `.env.local` file in each implementation to override:

```bash
# .env.local
VITE_ENABLE_PROFILING=true
VITE_LOG_RENDERS=true
```

## Next Steps

1. **Run all four implementations** to get a feel for each
2. **Profile each one** using React DevTools
3. **Record render counts** for consistency
4. **Build and analyze bundles** to see size differences
5. **Read RESULTS.md** for detailed analysis and decision framework
6. **Experiment**: Try modifying code to understand trade-offs

## Additional Resources

- **React Context API**: https://react.dev/reference/react/useContext
- **Zustand Docs**: https://github.com/pmndrs/zustand
- **Redux Toolkit Docs**: https://redux-toolkit.js.org/
- **React DevTools Guide**: https://react.dev/learn/react-developer-tools
- **Vite Documentation**: https://vitejs.dev/

## Support

If you encounter issues:

1. Check that Node.js and npm are properly installed
2. Try deleting `node_modules` and `package-lock.json`, then running `npm install` again
3. Ensure you're in the correct directory when running commands
4. Check that all required browser extensions are installed
5. Review the specific implementation's README in its directory

---

**Happy benchmarking! 🚀**
