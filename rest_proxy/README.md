# REST Proxy Server

A TypeScript/Express.js server that acts as a REST proxy for the gRPC DataService. This server converts HTTP REST calls to gRPC calls and handles the responses appropriately.

## Features

- **REST to gRPC Proxy**: Converts HTTP requests to gRPC calls
- **Unary Endpoint**: `GET /api/one-off` - Calls the gRPC GetOneOffData method
- **Streaming Endpoint**: `GET /api/streaming` - Streams data using Server-Sent Events (SSE)
- **CORS Support**: Configured for React frontend on port 3000
- **Error Handling**: Proper error responses and logging
- **Health Check**: `GET /health` endpoint

## Setup

### 1. Install Dependencies

```bash
cd rest_proxy
npm install
```

### 2. Build and Run

```bash
# Development mode with hot reload
npm run dev

# Or build and run production
npm run build
npm start
```

The server will start on **http://localhost:3001**

## Endpoints

### Health Check
- **URL**: `GET /health`
- **Response**: Server status and timestamp

### One-Off Data
- **URL**: `GET /api/one-off`
- **Description**: Calls the gRPC GetOneOffData method
- **Response**: JSON with success flag, data, and timestamp

Example response:
```json
{
  "success": true,
  "data": {
    "foo": "bar",
    "status": "OK",
    "statusCode": 200
  },
  "timestamp": "2023-12-14T10:30:00.000Z"
}
```

### Streaming Data
- **URL**: `GET /api/streaming`
- **Description**: Streams data from gRPC GetStreamingData method
- **Response**: Server-Sent Events (SSE) stream

Example stream events:
```
data: {"type":"connected","message":"Stream started","timestamp":"2023-12-14T10:30:00.000Z"}

data: {"type":"data","data":{"data":"Data chunk 1","timestamp":1640995200000,"chunk_number":1},"timestamp":"2023-12-14T10:30:01.500Z"}

data: {"type":"data","data":{"data":"Data chunk 2","timestamp":1640995203000,"chunk_number":2},"timestamp":"2023-12-14T10:30:04.000Z"}
```

## Architecture

The proxy server:
1. Receives HTTP REST requests
2. Converts them to gRPC calls
3. Handles gRPC responses:
   - **Unary**: Returns JSON response
   - **Streaming**: Converts to Server-Sent Events

## Dependencies

- **Express.js**: Web server framework
- **@grpc/grpc-js**: gRPC client library
- **@grpc/proto-loader**: Protocol buffer loader
- **cors**: CORS middleware
- **TypeScript**: Type safety

## Configuration

- **REST Port**: 3001
- **gRPC Server**: localhost:50051
- **CORS Origins**: localhost:3000, 127.0.0.1:3000

## Error Handling

The server provides detailed error responses:
- gRPC connection errors
- Protocol buffer parsing errors
- Stream disconnection handling
- 404 for unknown endpoints

## Logging

All requests and gRPC operations are logged with timestamps for debugging.