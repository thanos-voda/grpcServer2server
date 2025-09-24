# TypeScript REST Proxy Dockerfile
FROM node:18-alpine

WORKDIR /app

# Install curl for health checks
RUN apk add --no-cache curl

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm ci --only=production

# Copy application code
COPY . .

# Generate protobuf files
RUN npm run generate-protos

# Build the TypeScript application
RUN npm run build

# Expose ports for REST API and WebSocket
EXPOSE 3001 8080

# Health check
HEALTHCHECK --interval=10s --timeout=5s --start-period=30s --retries=3 \
    CMD curl -f http://localhost:3001/health || exit 1

# Run the REST proxy server
CMD ["npm", "start"]