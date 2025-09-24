# React gRPC Client

A React TypeScript application that provides a user interface for interacting with gRPC services through a REST proxy server.

## Features

- **Two Main Sections**:
  1. **One-Off Data**: Button to fetch single response from gRPC unary method
  2. **Streaming Data**: Start/stop streaming data from gRPC streaming method

- **Real-time Updates**: Uses Server-Sent Events (SSE) for live streaming data
- **Error Handling**: User-friendly error messages and loading states
- **Responsive Design**: Clean, modern UI with proper styling
- **TypeScript**: Full type safety throughout the application

## Setup

### 1. Install Dependencies

```bash
cd react_client
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The React app will start on **http://localhost:3000**

## Project Structure

```
react_client/
├── src/
│   ├── components/
│   │   ├── OneOffDataComponent.tsx    # Unary endpoint UI
│   │   └── StreamingDataComponent.tsx # Streaming endpoint UI
│   ├── App.tsx                        # Main app component
│   ├── main.tsx                       # React entry point
│   └── index.css                      # Global styles
├── public/
├── package.json
├── tsconfig.json
└── vite.config.ts                     # Vite configuration with proxy
```

## Components

### OneOffDataComponent
- Provides input field (demonstration purposes)
- Button to trigger gRPC unary call
- Displays JSON response with formatting
- Shows loading states and error handling

### StreamingDataComponent  
- Input field for demonstration
- Start/Stop streaming controls
- Real-time display of streaming chunks
- Connection status indicator
- Automatic cleanup on component unmount

## Features in Detail

### One-Off Data Section
- Click "Get One-Off Data" to call the unary gRPC endpoint
- Displays the response: `{foo: "bar", status: "OK", statusCode: 200}`
- Shows timestamp of when data was received
- Clear button to reset the response area

### Streaming Data Section
- Click "Start Streaming" to begin real-time data stream
- Each chunk appears in real-time with:
  - Chunk number
  - Data content
  - Server timestamp
  - Local timestamp
- Connection status indicator (green = connected, red = disconnected)
- Stop button to end the stream
- Clear button to remove all stream history
- Keeps last 50 stream events to prevent memory issues

### Visual Indicators
- 🟢 Connected status (green dot)
- 🔴 Disconnected status (red dot) 
- 🟡 Connecting status (yellow dot with pulse animation)
- Loading spinners during API calls
- Color-coded success/error messages

## API Integration

The app communicates with the REST proxy server on port 3001:

- **Unary calls**: `GET /api/one-off`
- **Streaming**: `GET /api/streaming` (Server-Sent Events)

Vite development server is configured with proxy rules to forward `/api/*` requests to the REST proxy server.

## Error Handling

- Network connection errors
- gRPC server unavailable
- Stream disconnection
- JSON parsing errors
- User-friendly error messages with actionable advice

## Technology Stack

- **React 18**: Modern React with hooks
- **TypeScript**: Full type safety
- **Vite**: Fast development and build tool
- **Axios**: HTTP client for REST calls
- **EventSource**: Built-in browser API for Server-Sent Events
- **CSS**: Custom styling with modern design

## Development

### Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Prerequisites

Make sure these are running before starting the React app:
1. **Python gRPC server** on port 50051
2. **REST proxy server** on port 3001

## Usage Flow

1. Start all three services (gRPC server, REST proxy, React app)
2. Open http://localhost:3000 in your browser
3. Use the "One-Off Data" section to test the unary endpoint
4. Use the "Streaming Data" section to test real-time streaming
5. Monitor the console for detailed logging of all API calls