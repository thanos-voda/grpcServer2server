# Full-Stack Real-Time Streaming Application

A complete three-tier architecture demonstrating multiple real-time streaming protocols:
- **Python gRPC Server**: Core streaming data service
- **TypeScript REST Proxy**: HTTP/SSE/WebSocket gateway 
- **React Frontend**: Multi-protocol streaming UI
- **Docker Deployment**: Complete containerized setup

## Architecture Overview

This application showcases different streaming approaches:
- **HTTP Requests**: Traditional request/response
- **Server-Sent Events (SSE)**: Unidirectional real-time streaming
- **WebSockets**: Bidirectional real-time communication
- **gRPC Streaming**: High-performance backend streaming

## Project Structure

```
grpcServer2Server/
├── protos/
│   └── service.proto          # Shared protocol buffer definitions
├── grpc_server/               # Python gRPC streaming server
│   ├── grpc_server.py         # gRPC service implementation
│   ├── server_logic.py        # Business logic
│   ├── requirements.txt       # Python dependencies
│   └── Dockerfile            # Container configuration
├── rest_proxy/                # TypeScript REST/WebSocket gateway
│   ├── src/index.ts          # Express server with multiple endpoints
│   ├── generated/            # Generated protobuf TypeScript files
│   ├── package.json          # Node.js dependencies
│   └── Dockerfile            # Container configuration
├── react_client/              # React streaming UI
│   ├── src/
│   │   ├── App.tsx           # Main application component
│   │   └── components/       # Streaming UI components
│   ├── package.json          # React dependencies
│   └── Dockerfile            # Container configuration
├── typescript_client/         # Direct gRPC client (demo)
└── docker-compose.yml         # Complete deployment setup
```

## Quick Start

### Option 1: Docker (Recommended)

```bash
# Start the complete stack
docker-compose up --build

# Access the application
open http://localhost:3000
```

**Ports:**
- `3000` - React frontend (main application)
- `3001` - REST API endpoints
- `8080` - WebSocket server
- `50051` - gRPC server (internal)

### Option 2: Local Development

**Terminal 1 - gRPC Server:**
```bash
cd grpc_server
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python grpc_server.py
```

**Terminal 2 - REST Proxy:**
```bash
cd rest_proxy
npm install
npm run dev
```

**Terminal 3 - React Client:**
```bash
cd react_client
npm install
npm run dev
```

## API Endpoints

### React Frontend (`localhost:3000`)
- **One-Off Data**: HTTP request/response demo
- **SSE Streaming**: Server-Sent Events real-time updates  
- **WebSocket Streaming**: Bidirectional real-time communication with start/stop controls

### REST Proxy (`localhost:3001`)
- `GET /one-off` - Single data request
- `GET /streaming` - Server-Sent Events stream
- `GET /health` - Health check endpoint
- `WebSocket /ws` - Real-time streaming with controls

### gRPC Server (`localhost:50051`)
- `GetOneOffData()` - Unary RPC returning single response
- `GetStreamingData()` - Server streaming RPC with real-time data chunks

## Features

### Multiple Streaming Protocols
- **HTTP**: Traditional request/response for one-time data
- **Server-Sent Events**: Unidirectional server-to-client streaming
- **WebSockets**: Full-duplex communication with start/stop controls
- **gRPC Streaming**: High-performance backend streaming

### Stream Management
- **Cancellation**: Stop streaming from UI with backend cleanup
- **Auto-reconnect**: WebSocket reconnection on connection loss
- **Error Handling**: Graceful degradation and user feedback

## Testing

### Via React UI
Navigate to `http://localhost:3000` and use the interactive components:
- Click "Fetch One-Off Data" for HTTP requests
- Click "Start SSE Stream" for Server-Sent Events
- Click "Connect WebSocket" for bidirectional streaming

### Via REST API
```bash
# Test HTTP endpoint
curl http://localhost:3001/one-off

# Test SSE stream
curl -H "Accept: text/event-stream" http://localhost:3001/streaming
```

### Via gRPC (requires grpcurl)
```bash
# Test unary endpoint
grpcurl -plaintext localhost:50051 grpcserver.DataService/GetOneOffData

# Test streaming endpoint  
grpcurl -plaintext localhost:50051 grpcserver.DataService/GetStreamingData
```

## Development

### Technology Stack
- **Backend**: Python 3.11+ with gRPC, reflection support
- **Gateway**: Node.js 18+ with Express, WebSocket, gRPC clients  
- **Frontend**: React 19 with TypeScript, Vite bundler
- **Deployment**: Docker Compose with multi-stage builds

### Protobuf Generation
```bash
# Python (in grpc_server/)
python -m grpc_tools.protoc --python_out=. --grpc_python_out=. --proto_path=../protos ../protos/service.proto

# TypeScript (in rest_proxy/)
npm run generate-protos
```

### Adding New Features

1. **Update Protocol**: Modify `protos/service.proto`
2. **Backend**: Implement in `grpc_server/server_logic.py`
3. **Gateway**: Add REST/WebSocket endpoints in `rest_proxy/src/index.ts`
4. **Frontend**: Create React components in `react_client/src/components/`
5. **Deploy**: Update Docker configuration if needed

## Troubleshooting

### Docker Issues
```bash
# Clean rebuild
docker-compose down
docker system prune -f
docker-compose up --build

# Check container logs
docker-compose logs grpc-server
docker-compose logs rest-proxy
docker-compose logs react-client
```

### Development Issues
- **gRPC Connection**: Ensure server is running on port 50051
- **CORS Errors**: REST proxy includes CORS middleware
- **WebSocket Disconnects**: Auto-reconnection is implemented
- **Build Errors**: Check Node.js/Python versions match requirements

## Architecture Benefits

- **Separation of Concerns**: Clean separation between data, transport, and UI layers
- **Protocol Flexibility**: Multiple streaming options for different use cases
- **Type Safety**: Full TypeScript support with generated protobuf types
- **Scalability**: Containerized services with independent scaling
- **Real-time Capabilities**: Multiple streaming protocols with proper cleanup