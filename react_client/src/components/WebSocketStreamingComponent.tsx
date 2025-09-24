import React, { useState, useEffect, useRef } from 'react';

interface WebSocketMessage {
  type: string;
  data?: any;
  message?: string;
  error?: string;
  timestamp: string;
}

interface StreamData {
  data: string;
  timestamp: string;
  chunk_number: number;
}

const WebSocketStreamingComponent: React.FC = () => {
  const [connectionStatus, setConnectionStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
  const [streamData, setStreamData] = useState<StreamData[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string>('');
  const wsRef = useRef<WebSocket | null>(null);

  // Auto-connect to WebSocket on component mount
  useEffect(() => {
    connectWebSocket();
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  const connectWebSocket = () => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;

    setConnectionStatus('connecting');
    wsRef.current = new WebSocket('ws://localhost:8080');

    wsRef.current.onopen = () => {
      console.log('✅ WebSocket connected');
      setConnectionStatus('connected');
    };

    wsRef.current.onmessage = (event) => {
      try {
        const message: WebSocketMessage = JSON.parse(event.data);
        console.log('📨 WebSocket message received:', message);

        // Handle different message types
        switch (message.type) {
          case 'stream_data':
            if (message.data) {
              setStreamData(prev => [...prev.slice(-19), message.data]); // Keep last 20 chunks
            }
            setError(''); // Clear any previous errors
            break;
          case 'stream_started':
            setIsStreaming(true);
            setStreamData([]); // Clear previous data
            setError('');
            break;
          case 'stream_ended':
            setIsStreaming(false);
            break;
          case 'stream_stopped':
            setIsStreaming(false);
            console.log('✅ Stream stopped by user request');
            break;
          case 'stream_error':
            setIsStreaming(false);
            setError(message.error || 'Stream error occurred');
            break;
          case 'connected':
            setError('');
            break;
        }
      } catch (parseError) {
        console.error('❌ Error parsing WebSocket message:', parseError);
        setError('Error parsing WebSocket message');
      }
    };

    wsRef.current.onclose = () => {
      console.log('🔌 WebSocket disconnected');
      setConnectionStatus('disconnected');
      setIsStreaming(false);
      // Auto-reconnect after 3 seconds
      setTimeout(() => {
        if (connectionStatus !== 'connected') {
          connectWebSocket();
        }
      }, 3000);
    };

    wsRef.current.onerror = (error) => {
      console.error('❌ WebSocket error:', error);
      setConnectionStatus('disconnected');
    };
  };

  const startStreaming = async () => {
    if (connectionStatus !== 'connected') {
      setError('WebSocket not connected. Please wait for connection.');
      return;
    }

    if (isStreaming) {
      setError('Streaming is already active');
      return;
    }

    try {
      console.log('🚀 Triggering WebSocket stream via HTTP');
      setError('');
      
      const response = await fetch('http://localhost:3001/api/websocket-stream', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      console.log('✅ Stream trigger response:', result);

      if (!result.success) {
        setError(result.error || 'Failed to start streaming');
      }
    } catch (fetchError: any) {
      console.error('❌ Error triggering stream:', fetchError);
      setError(`Failed to start streaming: ${fetchError.message}`);
    }
  };

  const stopStreaming = async () => {
    if (!isStreaming) return;

    console.log('🛑 Stopping WebSocket stream...');
    setError('');
    
    try {
      // Call the backend stop endpoint
      const response = await fetch('http://localhost:3001/api/stop-websocket-stream', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      console.log('✅ Stream stop response:', result);

      if (result.success) {
        setIsStreaming(false);
      } else {
        setError(result.error || 'Failed to stop streaming');
      }
    } catch (fetchError: any) {
      console.error('❌ Error stopping stream:', fetchError);
      setError(`Failed to stop streaming: ${fetchError.message}`);
      // Still update local state even if backend call failed
      setIsStreaming(false);
    }
  };

  const clearStream = () => {
    setStreamData([]);
    setError('');
  };

  return (
    <div className="section">
      <h2>🔌 WebSocket Streaming Data</h2>
      <p>
        This endpoint uses WebSocket for real-time bidirectional communication. 
        Auto-connects on load, then HTTP POST triggers the gRPC stream.
      </p>

      {/* Connection Status */}
      <div className="connection-status">
        <strong>WebSocket Status: </strong>
        <span className={`status ${connectionStatus}`}>
          {connectionStatus.toUpperCase()}
          {isStreaming && <span> (STREAMING)</span>}
        </span>
      </div>

      <div>
        <button 
          className="button" 
          onClick={startStreaming} 
          disabled={connectionStatus !== 'connected' || isStreaming}
        >
          {isStreaming ? 'Streaming...' : 'Start WebSocket Stream'}
        </button>
        
        {isStreaming && (
          <button 
            className="button danger" 
            onClick={stopStreaming}
          >
            Stop Streaming
          </button>
        )}
        
        {streamData.length > 0 && (
          <button 
            className="button danger" 
            onClick={clearStream}
          >
            Clear Stream Data
          </button>
        )}
      </div>

      <div className="response-area">
        <div className="response-title">WebSocket Stream ({streamData.length} chunks received):</div>
        
        {error && (
          <div className="error">
            ❌ {error}
          </div>
        )}

        {connectionStatus === 'connecting' && (
          <div className="loading">
            🔄 Connecting to WebSocket server...
          </div>
        )}

        {connectionStatus === 'disconnected' && !error && (
          <div className="error">
            🔌 WebSocket disconnected. Attempting to reconnect...
          </div>
        )}

        {streamData.length > 0 && (
          <div className="stream-container">
            {streamData.map((chunk, index) => (
              <div key={index} className="stream-item">
                <div className="stream-data">
                  <strong>Chunk #{chunk.chunk_number}:</strong> {chunk.data}
                </div>
                <div className="timestamp">
                  Received: {new Date(chunk.timestamp).toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        )}

        {streamData.length === 0 && !error && connectionStatus === 'connected' && !isStreaming && (
          <div className="info">
            💡 WebSocket connected. Click "Start WebSocket Stream" to begin receiving data.
          </div>
        )}
      </div>

      <div className="info-box">
        <strong>How WebSocket streaming works:</strong><br/>
        1. WebSocket auto-connects when component loads<br/>
        2. Click "Start WebSocket Stream" to send HTTP POST to trigger gRPC streaming<br/>
        3. REST proxy forwards gRPC chunks via WebSocket in real-time<br/>
        4. Data appears instantly as it's received from the gRPC server
      </div>
    </div>
  );
};

export default WebSocketStreamingComponent;