# TypeScript gRPC Client

A TypeScript client for consuming the Python gRPC server endpoints.

## Features

- **Unary RPC**: Calls `GetOneOffData` to get a single response
- **Streaming RPC**: Calls `GetStreamingData` to receive streaming chunks
- **Error handling**: Proper error handling and logging
- **Graceful shutdown**: Handles Ctrl+C interruption

## Setup

### 1. Install Dependencies

```bash
cd typescript_client
npm install
```

### 2. Generate TypeScript Types (Optional)

If you want to generate TypeScript definitions from proto files:

```bash
npm run generate-protos
```

### 3. Build the Project

```bash
npm run build
```

## Usage

### Run the Client

Make sure your Python gRPC server is running first, then:

```bash
# Run with ts-node (development)
npm run dev

# Or build and run (production)
npm run build
npm start
```

### What the Client Does

1. **Tests Unary Endpoint**: Calls `GetOneOffData` and displays the response
2. **Tests Streaming Endpoint**: Calls `GetStreamingData` and continuously displays stream chunks

The streaming test will run indefinitely. Press `Ctrl+C` to stop the client.

### Expected Output

```
🔌 Connecting to gRPC server at localhost:50051

🚀 Calling GetOneOffData (Unary RPC)...
✅ GetOneOffData Response:
  foo: bar
  status: OK
  statusCode: 200

🚀 Calling GetStreamingData (Streaming RPC)...
📡 Listening for stream data (press Ctrl+C to stop)...

📦 Received stream chunk:
  data: Data chunk 1
  timestamp: 1640995200000
  chunk_number: 1
  ---
📦 Received stream chunk:
  data: Data chunk 2
  timestamp: 1640995202500
  chunk_number: 2
  ---
...
```

## Scripts

- `npm run build`: Compile TypeScript to JavaScript
- `npm run start`: Run the compiled JavaScript
- `npm run dev`: Run with ts-node for development
- `npm run generate-protos`: Generate TypeScript definitions from proto files
- `npm run clean`: Clean build artifacts

## Project Structure

```
typescript_client/
├── src/
│   └── index.ts           # Main client implementation
├── generated/             # Generated proto files (optional)
├── dist/                  # Compiled JavaScript output
├── package.json           # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── README.md             # This file
```

## Dependencies

- `@grpc/grpc-js`: Core gRPC library for Node.js
- `@grpc/proto-loader`: Protocol buffer loader
- `typescript`: TypeScript compiler
- `ts-node`: Run TypeScript directly without compilation
- `@types/node`: Node.js type definitions