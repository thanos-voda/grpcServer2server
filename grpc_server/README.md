# gRPC Server

A Python gRPC server with two endpoints:
1. **Unary endpoint**: Returns a simple response `{foo: "bar", status: "OK", statusCode: 200}`
2. **Streaming endpoint**: Streams data chunks with random delays between 1-2.5 seconds

## Project Structure

```
grpc_server/
├── service.proto          # Protocol buffer definition
├── server_logic.py        # Business logic implementation
├── grpc_server.py         # gRPC server implementation
├── requirements.txt       # Python dependencies
└── README.md             # This file
```

## Setup Instructions

### 1. Install Python Dependencies

```bash
pip install -r requirements.txt
```

### 2. Generate gRPC Code

Run this command in the `grpc_server` directory to generate the Python gRPC files from the proto definition:

```bash
python -m grpc_tools.protoc --python_out=. --grpc_python_out=. --proto_path=. service.proto
```

This will generate:
- `service_pb2.py` - Protocol buffer message classes
- `service_pb2_grpc.py` - gRPC service classes

### 3. Run the Server

```bash
python grpc_server.py
```

By default, the server runs on port `50051`. You can customize the port and number of workers:

```bash
python grpc_server.py --port 8080 --workers 20
```

## Endpoints

### GetSimpleResponse (Unary RPC)
- **Description**: Returns a simple one-off response
- **Response**: Contains `foo`, `status`, and `statusCode` fields

### StreamData (Server Streaming RPC)
- **Description**: Streams data chunks with random intervals
- **Behavior**: Each chunk is sent after a random delay between 1-2.5 seconds
- **Response**: Stream of messages containing `chunkId`, `data`, `timestamp`, `delayUsed`, and `status`

## Testing

You can test the server using:
1. A gRPC client (Python, Go, Node.js, etc.)
2. gRPC command-line tools like `grpcurl`
3. gRPC testing tools like BloomRPC or Postman

Example using grpcurl:

```bash
# Test unary endpoint
grpcurl -plaintext localhost:50051 MyService/GetSimpleResponse

# Test streaming endpoint  
grpcurl -plaintext localhost:50051 MyService/StreamData
```

## Files Description

- **`service.proto`**: Defines the gRPC service interface with message types and RPC methods
- **`server_logic.py`**: Contains the pure business logic separated from gRPC concerns
- **`grpc_server.py`**: Handles gRPC server setup, request/response mapping, and error handling
- **`requirements.txt`**: Lists all Python package dependencies needed to run the server