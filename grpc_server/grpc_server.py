"""
gRPC Server implementation that exposes the service endpoints.
This file handles the gRPC connection, service registration, and server lifecycle.
"""

import grpc
from concurrent import futures
import time
import logging
import sys
import os

# Add the current directory to the path to import generated gRPC files
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Import the generated gRPC files (these will be generated from your .proto file)
# Note: You'll need to generate these files using protoc after creating your .proto
try:
    import service_pb2
    import service_pb2_grpc
except ImportError:
    print("ERROR: gRPC generated files not found.")
    print("Please run the following command from the grpc_server directory:")
    print("python -m grpc_tools.protoc --python_out=. --grpc_python_out=. --proto_path=../protos ../protos/service.proto")
    sys.exit(1)

from server_logic import ServerLogic

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class DataServiceServicer(service_pb2_grpc.DataServiceServicer):
    """
    gRPC service implementation that bridges gRPC calls to business logic.
    """
    
    def __init__(self):
        self.logic = ServerLogic()
    
    def GetOneOffData(self, request, context):
        """
        Unary RPC endpoint that returns a simple response.
        
        Args:
            request: The gRPC request message
            context: The gRPC context
            
        Returns:
            OneOffResponse message with foo, status, and statusCode
        """
        try:
            logger.info("Received GetOneOffData request")
            
            # Get data from business logic
            response_data = self.logic.get_simple_response()
            
            # Create gRPC response
            response = service_pb2.OneOffResponse(
                foo=response_data["foo"],
                status=response_data["status"],
                statusCode=response_data["statusCode"]
            )
            
            logger.info(f"Sending response: {response_data}")
            return response
            
        except Exception as e:
            logger.error(f"Error in GetOneOffData: {e}")
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(f"Internal server error: {str(e)}")
            return service_pb2.OneOffResponse()
    
    def GetStreamingData(self, request, context):
        """
        Server streaming RPC endpoint that streams data chunks.
        
        Args:
            request: The gRPC request message
            context: The gRPC context
            
        Yields:
            StreamingResponse messages containing chunk data
        """
        try:
            logger.info("Starting GetStreamingData stream")
            
            # Stream data from business logic
            for chunk_data in self.logic.stream_data():
                # Check if client has disconnected
                if context.is_active():
                    # Create gRPC response
                    response = service_pb2.StreamingResponse(
                        data=chunk_data["data"],
                        timestamp=chunk_data["timestamp"],
                        chunk_number=chunk_data["chunk_number"]
                    )
                    
                    logger.info(f"Streaming chunk {chunk_data['chunk_number']}")
                    yield response
                else:
                    logger.info("Client disconnected, stopping stream")
                    break
                    
        except Exception as e:
            logger.error(f"Error in GetStreamingData: {e}")
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(f"Internal server error: {str(e)}")


def serve(port=50051, max_workers=10):
    """
    Start the gRPC server.
    
    Args:
        port: Port number to listen on (default: 50051)
        max_workers: Maximum number of worker threads (default: 10)
    """
    # Create gRPC server
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=max_workers))
    
    # Add our service to the server
    service_pb2_grpc.add_DataServiceServicer_to_server(DataServiceServicer(), server)
    
    # Listen on the specified port
    listen_addr = f'[::]:{port}'
    server.add_insecure_port(listen_addr)
    
    # Start the server
    server.start()
    logger.info(f"gRPC server started on {listen_addr}")
    logger.info("Server is ready to accept connections...")
    
    try:
        # Keep the server running
        while True:
            time.sleep(86400)  # Sleep for a day
    except KeyboardInterrupt:
        logger.info("Shutting down server...")
        server.stop(0)


if __name__ == '__main__':
    """
    Main entry point for the server.
    """
    import argparse
    
    parser = argparse.ArgumentParser(description='Start the gRPC server')
    parser.add_argument('--port', type=int, default=50051, 
                       help='Port to listen on (default: 50051)')
    parser.add_argument('--workers', type=int, default=10,
                       help='Maximum number of worker threads (default: 10)')
    
    args = parser.parse_args()
    
    print(f"Starting gRPC server on port {args.port} with {args.workers} workers...")
    serve(port=args.port, max_workers=args.workers)