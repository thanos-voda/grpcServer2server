# 🚀 gRPC Server-to-Server Communication with Docker

This project demonstrates a complete gRPC-to-REST-to-React architecture using Docker Compose for easy deployment.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Client  │◄──►│   REST Proxy    │◄──►│  gRPC Server    │
│   (Port 3000)   │    │  (Port 3001)    │    │  (Port 50051)   │
│                 │    │  WebSocket 8080 │    │    Python       │
│   Vite + React  │    │  TypeScript     │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🐳 Quick Start with Docker

### Prerequisites
- Docker Desktop installed
- Docker Compose available

### 1. Clone and Run
```bash
git clone <repository-url>
cd grpcServer2Server

# Build and start all services
docker-compose up --build
```

### 2. Access the Application
- **React Frontend**: http://localhost:3000
- **REST API**: http://localhost:3001
- **WebSocket**: ws://localhost:8080
- **gRPC Server**: localhost:50051

### 3. Stop Services
```bash
# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

## 🔧 Development Commands

### Individual Service Management
```bash
# Start only gRPC server
docker-compose up grpc-server

# Start gRPC + REST proxy
docker-compose up grpc-server rest-proxy

# Rebuild specific service
docker-compose up --build rest-proxy

# View logs
docker-compose logs -f rest-proxy
```

### Health Checks
```bash
# Check all services status
docker-compose ps

# Health check endpoints
curl http://localhost:3001/health  # REST Proxy
curl http://localhost:3000/health  # React Client
```

## 📦 Services Overview

### 1. gRPC Server (Python)
- **Location**: `./grpc_server/`
- **Port**: 50051
- **Features**: 
  - Unary RPC endpoint (`GetOneOffData`)
  - Server streaming RPC (`GetStreamingData`)
  - gRPC reflection enabled

### 2. REST Proxy (TypeScript/Node.js)
- **Location**: `./rest_proxy/`
- **Ports**: 3001 (HTTP), 8080 (WebSocket)
- **Features**:
  - REST endpoints for gRPC calls
  - Server-Sent Events streaming
  - WebSocket real-time streaming
  - TypeScript protobuf generation

### 3. React Client (TypeScript/React)
- **Location**: `./react_client/`
- **Port**: 3000
- **Features**:
  - One-off data fetching
  - Server-Sent Events streaming
  - WebSocket streaming
  - Real-time data visualization

## 🌐 API Endpoints

### REST Proxy Endpoints
- `GET /health` - Health check
- `GET /api/one-off` - Fetch single response from gRPC
- `GET /api/streaming` - Server-Sent Events stream
- `POST /api/websocket-stream` - Start WebSocket streaming
- `POST /api/stop-websocket-stream` - Stop WebSocket streaming

### WebSocket Events
- `connected` - Connection established
- `stream_started` - Streaming initiated
- `stream_data` - Data chunk received
- `stream_ended` - Stream completed
- `stream_stopped` - Stream cancelled
- `stream_error` - Error occurred

## 🔍 Troubleshooting

### Service Dependencies
The services start in order with health checks:
1. **gRPC Server** starts first
2. **REST Proxy** waits for gRPC health check
3. **React Client** waits for REST Proxy health check

### Common Issues

**Port Conflicts**:
```bash
# Check if ports are in use
lsof -i :3000 -i :3001 -i :8080 -i :50051

# Stop conflicting services
docker-compose down
```

**Build Issues**:
```bash
# Clean rebuild
docker-compose down -v
docker system prune -f
docker-compose up --build --force-recreate
```

**Network Issues**:
```bash
# Check Docker network
docker network ls
docker network inspect grpcserver2server_grpc-network
```

### Logs and Debugging
```bash
# View all logs
docker-compose logs

# Follow specific service logs
docker-compose logs -f grpc-server
docker-compose logs -f rest-proxy
docker-compose logs -f react-client

# Enter running container
docker-compose exec rest-proxy sh
```

## 🚀 Production Deployment

### Environment Variables
Create `.env` file:
```env
# gRPC Server
GRPC_PORT=50051

# REST Proxy
REST_PORT=3001
WEBSOCKET_PORT=8080
GRPC_SERVER_ADDRESS=grpc-server:50051

# React Client
REACT_APP_REST_PROXY_URL=http://localhost:3001
REACT_APP_WEBSOCKET_URL=ws://localhost:8080
```

### Docker Compose Override
Create `docker-compose.prod.yml`:
```yaml
version: '3.8'
services:
  rest-proxy:
    environment:
      - NODE_ENV=production
  react-client:
    environment:
      - NODE_ENV=production
```

Run with:
```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up
```

## 📊 Monitoring

### Health Checks
All services include health checks that report to Docker:
```bash
docker-compose ps  # Shows health status
```

### Resource Usage
```bash
docker stats  # View CPU/Memory usage
```

## 🧪 Testing the Application

1. **Open React Frontend**: http://localhost:3000
2. **Test One-off Data**: Click "Get One-Off Data"
3. **Test SSE Streaming**: Click "Start Streaming" in SSE section
4. **Test WebSocket**: 
   - WebSocket auto-connects on page load
   - Click "Start WebSocket Stream"
   - Click "Stop Streaming" to test cancellation
5. **Debug Panel**: Use debug component to test connectivity

## 📝 Development Notes

- **Hot Reload**: For development, mount volumes in docker-compose.override.yml
- **Protobuf Changes**: Rebuild REST proxy after modifying .proto files
- **TypeScript**: Full type safety across gRPC → TypeScript → React
- **BigInt Handling**: Automatic serialization of protobuf BigInt values

This Docker setup provides a complete development and deployment environment for the gRPC-REST-React architecture!