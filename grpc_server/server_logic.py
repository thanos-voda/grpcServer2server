"""Server business logic for DataService."""

import time
import random
from typing import Iterator, Dict, Any


class ServerLogic:
    """Business logic for server endpoints."""
    
    def get_simple_response(self) -> Dict[str, Any]:
        """Returns simple one-off response."""
        return {
            "foo": "bar",
            "status": "OK", 
            "statusCode": 200
        }
    
    def stream_data(self) -> Iterator[Dict[str, Any]]:
        """Streams data chunks with random intervals."""
        counter = 1
        
        while True:
            delay = random.uniform(1.0, 2.5)
            time.sleep(delay)
            
            chunk_data = {
                "data": f"Data chunk {counter}",
                "timestamp": int(time.time() * 1000),
                "chunk_number": counter
            }
            
            yield chunk_data
            counter += 1