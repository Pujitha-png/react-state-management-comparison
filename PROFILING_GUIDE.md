# Profiling & Benchmarking Guide

## Overview

This guide provides step-by-step instructions for profiling each state management implementation to measure performance, capture data, and generate accurate benchmark results.

## Prerequisites

- All three state management implementations installed (npm install in each directory)
- React DevTools browser extension installed and enabled
- Chrome DevTools or equivalent
- A consistent test environment (close unnecessary applications)

## Part 1: React DevTools Profiler

### 1.1 Installation & Setup

**Install React DevTools Extension:**
- **Chrome**: Go to Chrome Web Store → search "React DevTools" → install by Meta
- **Firefox**: Go to Firefox Add-ons → search "React DevTools" → install by Meta
- **Edge**: Available in Microsoft Edge Add-ons

**Verify Installation:**
1. Open any React app in your browser
2. Open Developer Tools (F12 or Right-click → Inspect)
3. Look for a "React DevTools" tab or the React icon in the toolbar
4. If using older version, you may need to click the React icon in the top right

### 1.2 Profiler Configuration

**Important**: React's StrictMode causes double renders in development. This is INTENTIONAL—React is checking for side effects. For accurate profiling:

**Option A: Profile with StrictMode (Recommended - Real Production Behavior)**
Keep StrictMode enabled as it catches bugs. Just account for double renders in your analysis.

**Option B: Temporarily Disable StrictMode**
Edit `src/main.jsx` and comment out the outer `<React.StrictMode>`:
```jsx
ReactDOM.createRoot(document.getElementById('root')).render(
  // <React.StrictMode>
    <App />
  // </React.StrictMode>,
)
```
Remember to re-enable after profiling!

## Part 2: Standardized Performance Testing

### Test 1: Re-render Profiling

**Objective**: Count component re-renders when adding items to cart

**Setup**:
```bash
# Terminal 1: Start the app (e.g., Redux version)
cd redux-version
npm run dev
# Opens http://localhost:5176
```

**Steps**:
1. Open http://localhost:5176 in Chrome/Firefox
2. Open React DevTools (F12 → React DevTools tab)
3. Navigate to the "Profiler" tab
4. **Check the box**: "Record why each component rendered"
5. Look for the record button (🔴 circle) - click it to start recording
6. **Perform test action**: Rapidly click "Add to Cart" on the **first product exactly 10 times**
   - Click, wait 200ms, click, wait 200ms, ...
   - Try to maintain consistent pacing
7. **Stop recording**: Click the red circle again

**Analysis**:
- Look at the "Flamegraph" view
- Each row = one render
- Width = render duration
- Hover over components to see:
  - Component name
  - Render duration (ms)
  - Why it rendered ("Context changed", "Hooks changed", etc.)

**Recording Results**:

| Component | Render Count | Render Reason |
|-----------|---|---|
| Header | ___ | ___ |
| ProductListPage | ___ | ___ |
| ProductCard | ___ | ___ |
| CartSidebar | ___ | ___ |
| CartItem | ___ | ___ |

### Test 2: Ranked Chart View

**Alternative view** that's easier to read:

1. In the Profiler, look for the "Ranked Chart" button/tab
2. This shows components sorted by render duration
3. The longest bars = slowest renders
4. Screenshot this view for comparison

**Key metrics to capture**:
- Total rendering time for the update
- Number of component renders
- Which components had the longest duration

### Test 3: Component Render Counter Validation

**Alternative method** using built-in counters (even more accurate):

1. Open the app in browser
2. Look for "Renders: N" text in the bottom-right of each main component
3. Record the initial counts for each component
4. Perform the "Add to Cart 10 times" test
5. Record final counts
6. Calculate: Final - Initial = actual re-renders

**Example**:
```
Before: Header (Renders: 5), ProductCard (Renders: 23)
After:  Header (Renders: 8), ProductCard (Renders: 37)
Change: Header (+3), ProductCard (+14)
```

## Part 3: Bundle Size Analysis

### 3.1 Build Setup

```bash
# For each implementation, build for production
cd zustand-version
npm install
npm run build
```

### 3.2 Analyze with Vite Visualizer

**Install bundle visualizer** (if not already in package.json):
```bash
npm install --save-dev vite-bundle-visualizer
```

**Update vite.config.js**:
```javascript
import { visualizer } from 'rollup-plugin-visualizer';

export default {
  // ... existing config
  plugins: [
    react(),
    visualizer({
      open: true,  // Auto-opens in browser
      filename: 'stats.html'
    })
  ]
}
```

**Generate report**:
```bash
npm run build
# This will auto-open stats.html showing tree visualization
```

### 3.3 Key Metrics to Record

**For Zustand**:
```
Main bundle: X.X KB
Zustand library: 2.8 KB gzipped
React deps: X.X KB
Total: Y.Y KB
```

**For Redux Toolkit**:
```
Main bundle: X.X KB
Redux Toolkit: 15.4 KB gzipped
React-Redux: 8.2 KB gzipped
React deps: X.X KB
Total: Y.Y KB
```

**Use this table**:

| Library | Component Size (KB) | Gzipped Size (KB) | % of Bundle |
|---------|---|---|---|
| Zustand | | | |
| @reduxjs/toolkit | | | |
| react-redux | | | |
| react | | | |
| react-dom | | | |
| Other | | | |
| **Total** | | | |

## Part 4: Redux DevTools Time-Travel

**Only applicable to Redux Toolkit version**

### Setup

1. Open http://localhost:5176 in Chrome
2. Open Redux DevTools Extension (look for icon or F12 → Redux)

### Steps

1. In Redux DevTools, you'll see a list of actions
2. Look for actions like `@@INIT`, `cart/addToCart`, etc.
3. **Time-travel**: Click on any action in the list to jump to that state
4. Watch the UI update to reflect that action
5. Verify the state displayed matches what you expect

### Recording

Take screenshot showing:
- Action timeline (left panel)
- State at a particular moment (right panel)
- Application UI reflecting that state

## Part 5: Creating Benchmark Table

### Data Collection Sheet

Run each implementation through ALL tests and fill out:

```markdown
## Collected Data

### Context API (Naive) - Profiling Results
- Test Date: ___
- Browser: Chrome/Firefox
- React DevTools Version: ___
- StrictMode: Enabled/Disabled

| Component | First Run | Flame Graph Shows |
|-----------|---|---|
| Header | ___ renders | Context changed |
| ProductListPage | ___ renders | Context changed |
| ProductCard | ___ renders | ___ |
| CartSidebar | ___ renders | ___ |
| CartItem | ___ renders | ___ |
| **TOTAL** | ___ renders | — |

### Bundle Analysis
- Build size: ___ KB (minified)
- Gzipped size: ___ KB
- Main chunk: ___ KB
- Vendor chunk: ___ KB

### Notes
- [Notable observations]
```

### Per-Implementation Profiling

**Run this sequence for EACH implementation**:

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Dev Server**
   ```bash
   npm run dev
   ```

3. **Run Profiler Test** (as described above)
   - Screenshot the flamegraph
   - Record render counts
   - Document observations

4. **Build and Analyze**
   ```bash
   npm run build
   npm run analyze  # If configured
   ```
   - Screenshot bundle visualization
   - Document library sizes

5. **Clean Up**
   ```bash
   npm run build
   rm -rf dist node_modules
   ```

## Part 6: Comparative Analysis

### Create Comparison Visualization

**Template**:
```
Re-renders for "Add to Cart" (10 clicks):

Context (Naive):  ████████████████████ 200+ re-renders
Context (Split):  ████████ 80 re-renders  (60% reduction)
Zustand:          ██████ 65 re-renders    (67% reduction)
Redux:            ██████ 70 re-renders    (65% reduction)
```

### Calculate Efficiency Metrics

```
Efficiency = (Naive renders - Implementation renders) / Naive renders * 100

Context Split: (200 - 80) / 200 * 100 = 60% more efficient
Zustand: (200 - 65) / 200 * 100 = 67% more efficient
Redux: (200 - 70) / 200 * 100 = 65% more efficient
```

## Part 7: Troubleshooting Profiler Issues

### Issue: DevTools Tab Missing

**Solution**:
```bash
# In Chrome DevTools:
1. Right-click anywhere on the page
2. Select "Inspect" or "Inspect Element"
3. Look for React tab at the top of DevTools
4. If missing, the site might not be running React

# Verify React is running:
1. Open Browser Console
2. Type: React
3. If it returns undefined, React isn't loaded
```

### Issue: Profiler Shows Confusing Metrics

**Solution**:
- StrictMode intentionally double-renders in development
- Disable it if you want "true" numbers
- But keep it to match actual development experience
- Production builds won't have this behavior

### Issue: Different Results Each Run

**Solution**:
- Close other applications/tabs
- Use incognito mode
- Disable browser extensions (except React DevTools)
- Run test multiple times and average results
- Consistent performance testing is hard!

## Part 8: Documenting Results

### Screenshot Checklist

For each implementation, capture:

- [ ] React DevTools Profiler flamegraph (10 "Add to Cart" actions)
- [ ] Render count comparison chart
- [ ] Bundle size treemap visualization
- [ ] Redux DevTools action timeline (if Redux version)

### Save As

```
profiling/
├── context-naive-profile.png
├── context-optimized-profile.png
├── zustand-profile.png
└── redux-toolkit-profile.png

bundle-analysis/
├── context-api-bundle.png
├── zustand-bundle.png
└── redux-toolkit-bundle.png
```

## Part 9: Advanced Profiling Tips

### Measure Actual User Experience

**Simulate Real Usage**:
1. Open DevTools Performance tab (not React DevTools)
2. Record performance timeline
3. Perform "Add to Cart" 10 times
4. Stop recording
5. Analyze:
   - CPU usage
   - Memory allocation
   - Frame rate
   - Paint events

### Monitor Memory Leaks

**For long-running app** (leave open for 5 minutes):
1. Chrome DevTools → Memory tab
2. Take heap snapshot
3. Perform actions for 5 minutes
4. Take another snapshot
5. Compare to see if memory grows uncontrollably

### Measure Time to Interactive

```bash
npm run build

# For Context and Zustand:
npx serve dist

# Use Google Lighthouse:
1. Open built app in Chrome
2. F12 → Lighthouse tab
3. Run "Performance" audit
4. Note "Time to Interactive" metric
```

## Conclusion

Following this guide provides:
- ✅ Consistent, reproducible results
- ✅ Apples-to-apples comparison
- ✅ Data for informed architectural decisions
- ✅ Understanding of each tool's strengths

**Remember**: Performance is important, but not everything. Developer experience, bundle size, and maintenance burden matter too!

