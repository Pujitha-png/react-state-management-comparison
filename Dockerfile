# Multi-stage Dockerfile for the Redux Toolkit implementation

# Stage 1: Build stage
FROM node:18-alpine AS builder

WORKDIR /app/redux-version

# Copy dependency manifest first for better layer caching
COPY redux-version/package.json ./

# Install dependencies
RUN npm install

# Copy application source
COPY redux-version/index.html ./
COPY redux-version/vite.config.js ./
COPY redux-version/src ./src

# Build the application
RUN npm run build

# Stage 2: Runtime stage
FROM nginx:alpine

# Install curl for healthcheck
RUN apk add --no-cache curl

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built assets from builder
COPY --from=builder /app/redux-version/dist /usr/share/nginx/html

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
    CMD curl -f http://localhost:3000 || exit 1

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
