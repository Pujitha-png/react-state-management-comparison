# React State Management Comparison

A comprehensive benchmark comparing three state management solutions for React: Context API, Zustand, and Redux Toolkit. This project implements the same shopping cart application three times to measure performance, bundle size, and developer experience.

## Project Structure

```
├── context-version/         # React Context API implementation
│   ├── naive/              # Single context provider (performance issue demonstration)
│   └── optimized/          # Split contexts (optimized version)
├── zustand-version/         # Zustand implementation
├── redux-version/           # Redux Toolkit implementation
├── profiling/              # React DevTools Profiler screenshots
├── bundle-analysis/        # Bundle size analysis screenshots
├── RESULTS.md              # Comprehensive benchmark results and analysis
├── docker-compose.yml      # Docker Compose configuration
├── Dockerfile              # Multi-stage Docker build
└── .env.example            # Environment variables template
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Docker & Docker Compose (for containerized deployment)
- React DevTools browser extension (for profiling)

### Running Each Implementation

#### Context API (Naive Version)
```bash
cd context-version/naive
npm install
npm run dev
```

#### Context API (Optimized Version)
```bash
cd context-version/optimized
npm install
npm run dev
```

#### Zustand Version
```bash
cd zustand-version
npm install
npm run dev
```

#### Redux Toolkit Version
```bash
cd redux-version
npm install
npm run dev
```

### Building for Production
```bash
npm run build
npm run preview  # Preview production build locally
```

### Docker Deployment
```bash
docker-compose up --build
# Application will be available at http://localhost:3000
```

## Benchmarking

Each implementation includes built-in render counters for the following components:
- Header
- ProductListPage
- ProductCard
- CartSidebar
- CartItem

To profile an implementation:
1. Open the application in a browser
2. Open React DevTools → Profiler tab
3. Check "Record why each component rendered"
4. Click Start Profiling
5. Click "Add to Cart" 10 times on the first product
6. Click Stop Profiling
7. Analyze the flame graph for re-render patterns

## Key Findings

See [RESULTS.md](./RESULTS.md) for comprehensive benchmark results, including:
- Re-render counts for each implementation
- Bundle size comparison
- Developer experience analysis
- Decision guide for choosing the right tool

## Features Implemented

- ✅ Product listing with add-to-cart functionality
- ✅ Shopping cart sidebar with item management
- ✅ User authentication state management
- ✅ Theme switcher (light/dark mode)
- ✅ Global notifications system
- ✅ Render counters for performance analysis
- ✅ React DevTools Profiler compatibility
- ✅ Redux DevTools support (Redux version)

## Library Versions

- **React**: 18.2+
- **Zustand**: 4.4+
- **Redux Toolkit**: 1.9+
- **React-Redux**: 8.1+
- **Vite**: 4.0+ (build tool)

## Performance Metrics Measured

1. **Re-renders**: Number of times each component re-rendered on state change
2. **Bundle Size**: Gzipped size of each library
3. **Boilerplate**: Lines of code for state management setup
4. **Developer Experience**: Time to implement and complexity
5. **Debugging**: Available tools and ease of troubleshooting

## Author Notes

This project demonstrates the trade-offs between different state management approaches:
- **Context API**: Zero dependencies, easy to learn, but prone to performance issues without optimization
- **Zustand**: Minimal boilerplate, excellent performance, great for small to medium apps
- **Redux Toolkit**: Battle-tested, comprehensive tooling, best for large-scale applications

Choose based on your application's size, team experience, and performance requirements.
