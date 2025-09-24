import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';

// Proto file path
const PROTO_PATH = path.join(__dirname, '../../protos/service.proto');

// gRPC server address
const SERVER_ADDRESS = 'localhost:50051';

// Load proto definition
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

// Load the gRPC package
const protoDescriptor = grpc.loadPackageDefinition(packageDefinition);
const grpcserver = protoDescriptor.grpcserver as any;

class GrpcClient {
  private client: any;

  constructor() {
    // Create gRPC client
    this.client = new grpcserver.DataService(
      SERVER_ADDRESS,
      grpc.credentials.createInsecure()
    );
  }

  /**
   * Test the unary RPC endpoint
   */
  async testGetOneOffData(): Promise<void> {
    return new Promise((resolve, reject) => {
      console.log('🚀 Calling GetOneOffData (Unary RPC)...');
      
      this.client.GetOneOffData({}, (error: any, response: any) => {
        if (error) {
          console.error('❌ Error calling GetOneOffData:', error);
          reject(error);
          return;
        }
        
        console.log('✅ GetOneOffData Response:');
        console.log('  foo:', response.foo);
        console.log('  status:', response.status);
        console.log('  statusCode:', response.statusCode);
        console.log('');
        
        resolve();
      });
    });
  }

  /**
   * Test the streaming RPC endpoint
   */
  async testGetStreamingData(): Promise<void> {
    return new Promise((resolve, reject) => {
      console.log('🚀 Calling GetStreamingData (Streaming RPC)...');
      console.log('📡 Listening for stream data (press Ctrl+C to stop)...');
      console.log('');

      const call = this.client.GetStreamingData({});
      
      call.on('data', (response: any) => {
        console.log('📦 Received stream chunk:');
        console.log('  data:', response.data);
        console.log('  timestamp:', response.timestamp);
        console.log('  chunk_number:', response.chunk_number);
        console.log('  ---');
      });
      
      call.on('end', () => {
        console.log('✅ Stream ended');
        resolve();
      });
      
      call.on('error', (error: any) => {
        console.error('❌ Stream error:', error);
        reject(error);
      });
    });
  }

  /**
   * Test both endpoints
   */
  async testBothEndpoints(): Promise<void> {
    try {
      // Test unary endpoint
      await this.testGetOneOffData();
      
      // Test streaming endpoint
      await this.testGetStreamingData();
      
    } catch (error) {
      console.error('❌ Error during testing:', error);
    }
  }

  /**
   * Close the client connection
   */
  close(): void {
    this.client.close();
  }
}

// Main execution
async function main() {
  const client = new GrpcClient();
  
  console.log('🔌 Connecting to gRPC server at', SERVER_ADDRESS);
  console.log('');
  
  try {
    // Test unary endpoint first
    await client.testGetOneOffData();
    
    // Then test streaming endpoint
    // Note: This will run indefinitely until you stop it
    console.log('⚠️  The streaming test will run continuously.');
    console.log('   Press Ctrl+C to stop the client.');
    console.log('');
    
    await client.testGetStreamingData();
    
  } catch (error) {
    console.error('❌ Failed to connect or test endpoints:', error);
    console.log('');
    console.log('💡 Make sure the Python gRPC server is running on port 50051');
    console.log('   Run: python grpc_server.py');
  } finally {
    client.close();
  }
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\\n\\n👋 Shutting down client...');
  process.exit(0);
});

// Run the client
if (require.main === module) {
  main().catch(console.error);
}

export { GrpcClient };