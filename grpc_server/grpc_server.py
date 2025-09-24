"""gRPC Server implementation for DataService."""

import grpc
from concurrent import futures
import time
import logging
import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))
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
    """gRPC service implementation."""
    
    def __init__(self):
        self.logic = ServerLogic()
    
    def GetOneOffData(self, request, context):
        """Unary RPC endpoint returning simple response."""
        try:
            logger.info("Received GetOneOffData request")
            response_data = self.logic.get_simple_response()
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
        """Server streaming RPC endpoint."""
        try:
            logger.info("Starting GetStreamingData stream")
            for chunk_data in self.logic.stream_data():
                if context.is_active():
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
    """Start the gRPC server."""
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=max_workers))
    service_pb2_grpc.add_DataServiceServicer_to_server(DataServiceServicer(), server)
    
    listen_addr = f'[::]:{port}'
    server.add_insecure_port(listen_addr)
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
    import argparse
    
    parser = argparse.ArgumentParser(description='Start the gRPC server')
    parser.add_argument('--port', type=int, default=50051, 
                       help='Port to listen on (default: 50051)')
    parser.add_argument('--workers', type=int, default=10,
                       help='Maximum number of worker threads (default: 10)')
    
    args = parser.parse_args()
    
    print(f"Starting gRPC server on port {args.port} with {args.workers} workers...")
    serve(port=args.port, max_workers=args.workers)