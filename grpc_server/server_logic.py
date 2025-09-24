"""
Server logic implementation for the gRPC service.
Contains the business logic for both unary and streaming endpoints.
"""

import time
import random
import asyncio
from typing import Iterator, Dict, Any, AsyncGenerator


class ServerLogic:
    """Business logic class containing the implementation for server endpoints."""
    
    def get_simple_response(self) -> Dict[str, Any]:
        """
        Returns a simple one-off response.
        
        Returns:
            Dict containing foo, status, and statusCode
        """
        return {
            "foo": "bar",
            "status": "OK", 
            "statusCode": 200
        }
    
    def stream_data(self) -> Iterator[Dict[str, Any]]:
        """
        Generator that streams data chunks with random intervals.
        Each chunk is sent with a random delay between 1 and 2.5 seconds.
        
        Yields:
            Dict containing chunk data with timestamp and counter
        """
        counter = 1
        
        while True:
            # Random delay between 1 and 2.5 seconds
            delay = random.uniform(1.0, 2.5)
            time.sleep(delay)
            
            # Create data chunk
            chunk_data = {
                "data": f"Data chunk {counter}",
                "timestamp": int(time.time() * 1000),  # Convert to milliseconds
                "chunk_number": counter
            }
            
            yield chunk_data
            counter += 1
            
            # Optional: Add a break condition to prevent infinite streaming
            # Uncomment the following lines if you want to limit the stream
            # if counter > 10:  # Stream 10 chunks then stop
            #     break
    
    async def async_stream_data(self) -> AsyncGenerator[Dict[str, Any], None]:
        """
        Async version of stream_data for better performance in async contexts.
        
        Yields:
            Dict containing chunk data with timestamp and counter
        """
        counter = 1
        
        while True:
            # Random delay between 1 and 2.5 seconds
            delay = random.uniform(1.0, 2.5)
            await asyncio.sleep(delay)
            
            # Create data chunk
            chunk_data = {
                "data": f"Async data chunk {counter}",
                "timestamp": int(time.time() * 1000),  # Convert to milliseconds
                "chunk_number": counter
            }
            
            yield chunk_data
            counter += 1