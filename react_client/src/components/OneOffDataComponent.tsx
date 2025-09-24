import React, { useState } from 'react';
import axios from 'axios';

interface OneOffResponse {
  success: boolean;
  data?: {
    foo: string;
    status: string;
    statusCode: number;
  };
  error?: string;
  timestamp: string;
}

const OneOffDataComponent: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<OneOffResponse | null>(null);
  const [error, setError] = useState<string>('');
  const [inputValue, setInputValue] = useState<string>('');

  const fetchOneOffData = async () => {
    setLoading(true);
    setError('');
    setResponse(null);

    try {
      console.log('🚀 Fetching one-off data...');
      const result = await axios.get<OneOffResponse>('/api/one-off');
      setResponse(result.data);
      console.log('✅ One-off data received:', result.data);
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || err.message || 'Unknown error';
      setError(errorMessage);
      console.error('❌ Error fetching one-off data:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearResponse = () => {
    setResponse(null);
    setError('');
  };

  return (
    <div className="section">
      <h2>📦 One-Off Data Endpoint</h2>
      <p>This endpoint calls the unary gRPC method and returns a single response.</p>
      
      <div className="input-group">
        <label htmlFor="oneoff-input">
          Input (optional - this endpoint doesn't use input, but you can type anything):
        </label>
        <input
          id="oneoff-input"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type anything here (not sent to server)..."
        />
      </div>

      <div>
        <button 
          className="button" 
          onClick={fetchOneOffData} 
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Get One-Off Data'}
        </button>
        
        {(response || error) && (
          <button 
            className="button danger" 
            onClick={clearResponse}
          >
            Clear Response
          </button>
        )}
      </div>

      <div className="response-area">
        <div className="response-title">Response:</div>
        
        {loading && (
          <div className="loading">
            🔄 Calling gRPC server via REST proxy...
          </div>
        )}

        {error && (
          <div className="error">
            <strong>Error:</strong> {error}
          </div>
        )}

        {response && (
          <div className="success">
            <strong>✅ Success!</strong>
            <div className="stream-data">
              <pre>{JSON.stringify(response, null, 2)}</pre>
            </div>
            <div className="stream-meta">
              Received at: {new Date(response.timestamp).toLocaleString()}
            </div>
          </div>
        )}

        {!loading && !response && !error && (
          <div style={{ color: '#666', fontStyle: 'italic' }}>
            Click the button above to fetch data from the gRPC server
          </div>
        )}
      </div>
    </div>
  );
};

export default OneOffDataComponent;