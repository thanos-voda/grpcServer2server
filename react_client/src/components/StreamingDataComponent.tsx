import React, { useState, useEffect, useRef } from 'react';

interface StreamData {
  data: string;
  timestamp: number;
  chunk_number: number;
}

interface StreamEvent {
  type: 'connected' | 'data' | 'error';
  message?: string;
  data?: StreamData;
  error?: string;
  timestamp: string;
}

const StreamingDataComponent: React.FC = () => {
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamItems, setStreamItems] = useState<StreamEvent[]>([]);
  const [error, setError] = useState<string>('');
  const [inputValue, setInputValue] = useState<string>('Stream request');
  const eventSourceRef = useRef<EventSource | null>(null);

  const startStreaming = () => {
    if (isStreaming) return;

    setIsStreaming(true);
    setError('');
    setStreamItems([]);

    console.log('🚀 Starting stream...');
    
    // Create EventSource for Server-Sent Events
    const eventSource = new EventSource('/api/streaming');
    eventSourceRef.current = eventSource;

    eventSource.onopen = () => {
      console.log('✅ Stream connection opened');
    };

    eventSource.onmessage = (event) => {
      try {
        const streamEvent: StreamEvent = JSON.parse(event.data);
        console.log('📦 Received stream event:', streamEvent);
        
        setStreamItems(prev => [streamEvent, ...prev].slice(0, 50)); // Keep last 50 items
      } catch (err) {
        console.error('❌ Error parsing stream data:', err);
      }
    };

    eventSource.onerror = (err) => {
      console.error('❌ Stream error:', err);
      setError('Stream connection error');
      stopStreaming();
    };
  };

  const stopStreaming = () => {
    if (!isStreaming) return;

    console.log('🛑 Stopping stream...');
    
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }
    
    setIsStreaming(false);
  };

  const clearStream = () => {
    setStreamItems([]);
    setError('');
  };

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
      }
    };
  }, []);

  const renderStreamItem = (item: StreamEvent, index: number) => {
    const isDataEvent = item.type === 'data' && item.data;
    const isErrorEvent = item.type === 'error';
    const isConnectedEvent = item.type === 'connected';

    return (
      <div 
        key={`${item.timestamp}-${index}`} 
        className={`stream-item ${isErrorEvent ? 'error' : ''}`}
      >
        <div className="stream-meta">
          <span className={`status-indicator ${
            isConnectedEvent ? 'connected' : 
            isErrorEvent ? 'disconnected' : 
            'connected'
          }`}></span>
          {item.type.toUpperCase()} - {new Date(item.timestamp).toLocaleTimeString()}
          {isDataEvent && ` (Chunk #${item.data.chunk_number})`}
        </div>
        
        {isConnectedEvent && (
          <div style={{ color: '#28a745' }}>
            {item.message}
          </div>
        )}
        
        {isDataEvent && (
          <div className="stream-data">
            <strong>Data:</strong> {item.data.data}<br/>
            <strong>Server Timestamp:</strong> {new Date(item.data.timestamp).toLocaleString()}<br/>
            <strong>Chunk Number:</strong> {item.data.chunk_number}
          </div>
        )}
        
        {isErrorEvent && (
          <div style={{ color: '#dc3545' }}>
            <strong>Error:</strong> {item.error}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="section">
      <h2>📡 Streaming Data Endpoint</h2>
      <p>This endpoint calls the streaming gRPC method and displays real-time data chunks.</p>
      
      <div className="input-group">
        <label htmlFor="streaming-input">
          Input (optional - this endpoint doesn't use input, but you can type anything):
        </label>
        <input
          id="streaming-input"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type anything here (not sent to server)..."
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <button 
          className="button" 
          onClick={startStreaming} 
          disabled={isStreaming}
        >
          {isStreaming ? 'Streaming...' : 'Start Streaming'}
        </button>
        
        <button 
          className="button danger" 
          onClick={stopStreaming} 
          disabled={!isStreaming}
        >
          Stop Stream
        </button>
        
        {streamItems.length > 0 && (
          <button 
            className="button" 
            onClick={clearStream}
            style={{ backgroundColor: '#6c757d' }}
          >
            Clear Stream
          </button>
        )}
      </div>

      <div className="response-area">
        <div className="response-title">
          Stream Status: 
          <span className={`status-indicator ${isStreaming ? 'connected' : 'disconnected'}`}></span>
          {isStreaming ? 'Connected' : 'Disconnected'}
          {streamItems.length > 0 && ` (${streamItems.length} events)`}
        </div>

        {error && (
          <div className="error">
            <strong>Error:</strong> {error}
          </div>
        )}

        {isStreaming && streamItems.length === 0 && !error && (
          <div className="loading">
            🔄 Waiting for stream data...
          </div>
        )}

        {streamItems.length > 0 && (
          <div className="stream-container">
            {streamItems.map((item, index) => renderStreamItem(item, index))}
          </div>
        )}

        {!isStreaming && streamItems.length === 0 && !error && (
          <div style={{ color: '#666', fontStyle: 'italic' }}>
            Click "Start Streaming" to begin receiving real-time data from the gRPC server.<br/>
            Each chunk arrives with a random delay between 1-2.5 seconds.
          </div>
        )}
      </div>
    </div>
  );
};

export default StreamingDataComponent;