# gRPC Server to Server Communication

This project demonstrates a complete gRPC setup with:
- **Python gRPC Server**: Provides unary and streaming endpoints
- **TypeScript gRPC Client**: Consumes both endpoints
- **Shared Protocol Buffers**: Common proto definitions used by both

## Project Structure

```
grpcServer2Server/
├── protos/
│   └── service.proto          # Shared protocol buffer definitions
├── grpc_server/               # Python gRPC server
│   ├── grpc_server.py         # gRPC server implementation
│   ├── server_logic.py        # Business logic
│   ├── requirements.txt       # Python dependencies
│   └── README.md             # Server-specific documentation
├── typescript_client/         # TypeScript gRPC client
│   ├── src/
│   │   └── index.ts          # Client implementation
│   ├── package.json          # Node.js dependencies
│   ├── tsconfig.json         # TypeScript configuration
│   └── README.md             # Client-specific documentation
└── README.md                 # This file
```

## Quick Start

### 1. Set Up the Python Server

```bash
cd grpc_server

# Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Generate Python gRPC files
python -m grpc_tools.protoc --python_out=. --grpc_python_out=. --proto_path=../protos ../protos/service.proto

# Start the server
python grpc_server.py
```

### 2. Set Up the TypeScript Client

```bash
cd typescript_client

# Install dependencies
npm install

# Run the client
npm run dev
```

## Endpoints

### DataService

The gRPC service provides two endpoints:

#### 1. GetOneOffData (Unary RPC)
- **Request**: Empty message
- **Response**: `OneOffResponse` with:
  - `foo`: "bar"
  - `status`: "OK"
  - `statusCode`: 200

#### 2. GetStreamingData (Server Streaming RPC)
- **Request**: Empty message
- **Response Stream**: `StreamingResponse` with:
  - `data`: "Data chunk N"
  - `timestamp`: Unix timestamp in milliseconds
  - `chunk_number`: Sequential chunk counter

The streaming endpoint sends chunks with random delays between 1-2.5 seconds.

## Testing with grpcurl

If you have `grpcurl` installed, you can test the endpoints:

```bash
# Test unary endpoint
grpcurl -plaintext localhost:50051 grpcserver.DataService/GetOneOffData

# Test streaming endpoint
grpcurl -plaintext localhost:50051 grpcserver.DataService/GetStreamingData
```

## Protocol Buffer Definition

The service is defined in `protos/service.proto`:

```protobuf
service DataService {
    rpc GetOneOffData(OneOffRequest) returns (OneOffResponse);
    rpc GetStreamingData(StreamingRequest) returns (stream StreamingResponse);
}
```

Both the Python server and TypeScript client generate their respective gRPC code from this shared proto file.

## Development

### Generating gRPC Code

**For Python:**
```bash
cd grpc_server
python -m grpc_tools.protoc --python_out=. --grpc_python_out=. --proto_path=../protos ../protos/service.proto
```

**For TypeScript:**
```bash
cd typescript_client
npm run generate-protos
```

### Adding New Endpoints

1. Update `protos/service.proto` with new RPC methods
2. Regenerate gRPC code for both Python and TypeScript
3. Implement the new methods in `grpc_server/server_logic.py`
4. Add the new method handlers in `grpc_server/grpc_server.py`
5. Update the TypeScript client to call the new endpoints

## Dependencies

**Python Server:**
- grpcio
- grpcio-tools
- protobuf

**TypeScript Client:**
- @grpc/grpc-js
- @grpc/proto-loader
- typescript
- ts-node

## Architecture

The project follows clean architecture principles:

- **Business Logic**: Separated in `server_logic.py` with no gRPC dependencies
- **Transport Layer**: `grpc_server.py` handles gRPC-specific concerns
- **Protocol Definition**: Shared proto files ensure contract consistency
- **Client Implementation**: TypeScript client demonstrates cross-language compatibility