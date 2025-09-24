import OneOffDataComponent from './components/OneOffDataComponent';
import StreamingDataComponent from './components/StreamingDataComponent';
import WebSocketStreamingComponent from './components/WebSocketStreamingComponent';
import DebugComponent from './components/DebugComponent';

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>🚀 gRPC Client Interface</h1>
        <p>Interact with gRPC services through a REST proxy</p>
      </header>

      <DebugComponent />
      <OneOffDataComponent />
      <StreamingDataComponent />
      <WebSocketStreamingComponent />

      <footer style={{ textAlign: 'center', marginTop: '40px', color: '#666' }}>
        <p>
          This app connects to a REST proxy on port 3001 which forwards requests to a gRPC server on port 50051
        </p>
      </footer>
    </div>
  );
}

export default App;