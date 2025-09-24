import { GrpcTransport } from '@protobuf-ts/grpc-transport';
import { DataServiceClient } from '../generated/service.client';
import { OneOffRequest, StreamingRequest } from '../generated/service';
import express from 'express';
import cors from 'cors';
import { ChannelCredentials } from '@grpc/grpc-js';

// gRPC server address
const GRPC_SERVER_ADDRESS = 'localhost:50051';

// REST server configuration
const REST_PORT = 3001;

/**
 * Utility function to convert BigInt values to strings for JSON serialization
 */
function serializeBigInt(obj: any): any {
  return JSON.parse(JSON.stringify(obj, (key, value) =>
    typeof value === 'bigint' ? value.toString() : value
  ));
}

class TypeSafeGrpcClient {
  private client: DataServiceClient;
  private transport: GrpcTransport;

  constructor() {
    // Create gRPC transport with proper credentials
    this.transport = new GrpcTransport({
      host: GRPC_SERVER_ADDRESS,
      channelCredentials: ChannelCredentials.createInsecure(),
    });

    // Create typed client
    this.client = new DataServiceClient(this.transport);
  }

  /**
   * Call the unary RPC endpoint with full type safety
   */
  async getOneOffData(): Promise<any> {
    try {
      const request: OneOffRequest = {}; // Fully typed request
      const { response } = await this.client.getOneOffData(request);
      
      console.log('✅ Typed GetOneOffData Response:', response);
      return {
        foo: response.foo,
        status: response.status,
        statusCode: response.statusCode
      };
    } catch (error) {
      console.error('❌ Error in typed GetOneOffData:', error);
      throw error;
    }
  }

  /**
   * Call the streaming RPC endpoint with full type safety
   */
  async* getStreamingData() {
    try {
      const request: StreamingRequest = {}; // Fully typed request
      const streamingCall = this.client.getStreamingData(request);
      
      for await (const response of streamingCall.responses) {
        console.log('📦 Typed stream chunk:', response);
        // Convert BigInt values to serializable format
        yield {
          data: response.data,
          timestamp: response.timestamp.toString(), // Convert BigInt to string
          chunk_number: response.chunkNumber
        };
      }
    } catch (error) {
      console.error('❌ Error in typed streaming:', error);
      throw error;
    }
  }

  /**
   * Close the client connection
   */
  close(): void {
    this.transport.close();
  }
}

class RestProxyServer {
  private app: express.Application;
  private grpcClient: TypeSafeGrpcClient;

  constructor() {
    this.app = express();
    this.grpcClient = new TypeSafeGrpcClient();
    this.setupMiddleware();
    this.setupRoutes();
  }

  private setupMiddleware(): void {
    // Enable CORS for all routes
    this.app.use(cors({
      origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
      credentials: true
    }));
    
    // Parse JSON bodies
    this.app.use(express.json());
    
    // Logging middleware
    this.app.use((req, res, next) => {
      console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
      next();
    });
  }

  private setupRoutes(): void {
    // CORS preflight handler
    this.app.options('*', (req, res) => {
      res.header('Access-Control-Allow-Origin', '*');
      res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
      res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Cache-Control');
      res.sendStatus(200);
    });

    // Health check endpoint
    this.app.get('/health', (req, res) => {
      res.json({ status: 'OK', timestamp: new Date().toISOString() });
    });

    // Unary endpoint - Get one-off data with full type safety
    this.app.get('/api/one-off', async (req, res) => {
      try {
        console.log('🚀 REST: Calling typed GetOneOffData endpoint');
        const result = await this.grpcClient.getOneOffData();
        const responseData = {
          success: true,
          data: result,
          timestamp: new Date().toISOString()
        };
        // Use serializeBigInt to safely handle any BigInt values
        res.json(serializeBigInt(responseData));
      } catch (error: any) {
        console.error('❌ REST: Error in typed GetOneOffData:', error);
        res.status(500).json({
          success: false,
          error: error.message || 'Internal server error',
          timestamp: new Date().toISOString()
        });
      }
    });

    // Streaming endpoint - Server-Sent Events with type safety
    this.app.get('/api/streaming', async (req, res) => {
      try {
        console.log('🚀 REST: Starting typed streaming endpoint');
        
        // Set up Server-Sent Events
        res.writeHead(200, {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          'Connection': 'keep-alive',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': 'Cache-Control'
        });

        // Send initial connection message
        res.write(`data: ${JSON.stringify({
          type: 'connected',
          message: 'Typed stream started',
          timestamp: new Date().toISOString()
        })}\n\n`);

        // Handle client disconnect
        req.on('close', () => {
          console.log('🔌 Client disconnected from typed stream');
        });

        // Stream data from gRPC with full type safety
        try {
          for await (const chunk of this.grpcClient.getStreamingData()) {
            // Check if client is still connected
            if (req.destroyed) {
              console.log('🔌 Request destroyed, stopping typed stream');
              break;
            }

            // Send data as Server-Sent Event with BigInt handling
            const eventData = {
              type: 'data',
              data: chunk,
              timestamp: new Date().toISOString()
            };

            // Use serializeBigInt to safely handle any remaining BigInt values
            const serializedData = serializeBigInt(eventData);
            res.write(`data: ${JSON.stringify(serializedData)}\n\n`);
          }
        } catch (streamError: any) {
          console.error('❌ Typed streaming error:', streamError);
          res.write(`data: ${JSON.stringify({
            type: 'error',
            error: streamError.message,
            timestamp: new Date().toISOString()
          })}\n\n`);
        }

      } catch (error: any) {
        console.error('❌ REST: Error in typed streaming endpoint:', error);
        res.status(500).json({
          success: false,
          error: error.message || 'Internal server error',
          timestamp: new Date().toISOString()
        });
      }
    });

    // 404 handler
    this.app.use('*', (req, res) => {
      res.status(404).json({
        success: false,
        error: 'Endpoint not found',
        availableEndpoints: [
          'GET /health',
          'GET /api/one-off',
          'GET /api/streaming'
        ]
      });
    });
  }

  public start(): void {
    this.app.listen(REST_PORT, () => {
      console.log(`🌐 TypeSafe REST Proxy Server started on http://localhost:${REST_PORT}`);
      console.log(`📡 Proxying gRPC calls to ${GRPC_SERVER_ADDRESS} with full TypeScript support`);
      console.log('');
      console.log('Available endpoints:');
      console.log(`  • GET  http://localhost:${REST_PORT}/health`);
      console.log(`  • GET  http://localhost:${REST_PORT}/api/one-off`);
      console.log(`  • GET  http://localhost:${REST_PORT}/api/streaming`);
      console.log('');
      console.log('💡 All protobuf types are fully type-safe with IntelliSense support!');
    });
  }

  public stop(): void {
    this.grpcClient.close();
  }
}

// Main execution
function main() {
  const server = new RestProxyServer();
  
  // Handle graceful shutdown
  process.on('SIGINT', () => {
    console.log('\n\n👋 Shutting down TypeSafe REST proxy server...');
    server.stop();
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    console.log('\n\n👋 Shutting down TypeSafe REST proxy server...');
    server.stop();
    process.exit(0);
  });

  // Start the server
  server.start();
}

// Run the server
if (require.main === module) {
  main();
}

export { RestProxyServer, TypeSafeGrpcClient };