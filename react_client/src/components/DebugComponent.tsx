import React, { useState } from 'react';
import axios from 'axios';

const DebugComponent: React.FC = () => {
  const [debugInfo, setDebugInfo] = useState<string>('');

  const testConnectivity = async () => {
    setDebugInfo('Testing connectivity...\n');
    
    try {
      // Test 1: Direct call to REST proxy health endpoint
      setDebugInfo(prev => prev + '1. Testing health endpoint...\n');
      const healthResponse = await axios.get('/health');
      setDebugInfo(prev => prev + `✅ Health: ${JSON.stringify(healthResponse.data)}\n`);
      
      // Test 2: Test one-off endpoint
      setDebugInfo(prev => prev + '2. Testing one-off endpoint...\n');
      const oneOffResponse = await axios.get('/api/one-off');
      setDebugInfo(prev => prev + `✅ One-off: ${JSON.stringify(oneOffResponse.data)}\n`);
      
      // Test 3: Test direct REST proxy connection (bypassing Vite proxy)
      setDebugInfo(prev => prev + '3. Testing direct connection to REST proxy...\n');
      const directResponse = await axios.get('http://localhost:3001/health');
      setDebugInfo(prev => prev + `✅ Direct: ${JSON.stringify(directResponse.data)}\n`);
      
    } catch (error: any) {
      setDebugInfo(prev => prev + `❌ Error: ${error.message}\n`);
      if (error.response) {
        setDebugInfo(prev => prev + `Response status: ${error.response.status}\n`);
        setDebugInfo(prev => prev + `Response data: ${JSON.stringify(error.response.data)}\n`);
      }
    }
  };

  const testStreaming = () => {
    setDebugInfo(prev => prev + '\n--- Testing Streaming ---\n');
    
    const eventSource = new EventSource('/api/streaming');
    
    eventSource.onopen = () => {
      setDebugInfo(prev => prev + '✅ EventSource opened\n');
    };
    
    eventSource.onmessage = (event) => {
      setDebugInfo(prev => prev + `📦 Message: ${event.data}\n`);
    };
    
    eventSource.onerror = (error) => {
      setDebugInfo(prev => prev + `❌ EventSource error: ${JSON.stringify(error)}\n`);
      eventSource.close();
    };
    
    // Close after 10 seconds
    setTimeout(() => {
      eventSource.close();
      setDebugInfo(prev => prev + '🛑 EventSource closed after 10s\n');
    }, 10000);
  };

  return (
    <div className="section" style={{ backgroundColor: '#f0f0f0' }}>
      <h2>🔧 Debug Panel</h2>
      <p>Use this to test connectivity between React app and REST proxy</p>
      
      <div>
        <button className="button" onClick={testConnectivity}>
          Test API Connectivity
        </button>
        <button className="button" onClick={testStreaming}>
          Test Streaming (10s)
        </button>
        <button className="button danger" onClick={() => setDebugInfo('')}>
          Clear Debug
        </button>
      </div>
      
      <div className="response-area">
        <div className="response-title">Debug Output:</div>
        <pre style={{ 
          backgroundColor: '#000', 
          color: '#00ff00', 
          padding: '12px', 
          borderRadius: '4px',
          fontSize: '12px',
          maxHeight: '300px',
          overflow: 'auto'
        }}>
          {debugInfo || 'Click buttons above to test connectivity...'}
        </pre>
      </div>
    </div>
  );
};

export default DebugComponent;