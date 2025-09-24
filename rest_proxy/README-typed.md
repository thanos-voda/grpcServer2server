# TypeScript gRPC REST Proxy

A REST proxy server with **full TypeScript type safety** for gRPC services. This version generates proper TypeScript protobuf files with complete IDE support.

## ✨ **Key Improvements:**

- 🎯 **Full Type Safety**: All protobuf messages are properly typed
- 🔍 **Go to Definition**: Jump to proto definitions in your IDE
- 💡 **IntelliSense**: Auto-completion for all protobuf fields
- 🛡️ **Compile-time Checks**: Catch proto field errors at build time
- 🔧 **Better Refactoring**: Safe rename operations across proto files

## Setup

### 1. Install Dependencies

```bash
cd rest_proxy
npm install
```

### 2. Generate TypeScript Protobuf Files

```bash
npm run generate-protos
```

This will generate:
- `generated/service.ts` - Full TypeScript protobuf implementation
- `generated/service.client.ts` - Typed gRPC client
- Complete type definitions with IntelliSense support

### 3. Run the TypeSafe Server

```bash
# Development with auto-generation
npm run dev

# Or build and run
npm run build
npm start
```

## Generated Files Structure

```
rest_proxy/
├── generated/
│   ├── service.ts           # TypeScript protobuf messages
│   └── service.client.ts    # Typed gRPC client
├── src/
│   ├── index.ts            # Original implementation (proto-loader)
│   └── index-typed.ts      # New TypeSafe implementation
└── package.json
```

## TypeScript Benefits

### **Before (proto-loader):**
```typescript
// No type safety, no IntelliSense
const response = await grpcClient.GetOneOffData({});
console.log(response.foo); // ❌ No autocomplete, runtime errors possible
```

### **After (protobuf-ts):**
```typescript
// Full type safety with IntelliSense
const request: OneOffRequest = {}; // ✅ Fully typed
const { response } = await client.getOneOffData(request); // ✅ Autocomplete
console.log(response.foo); // ✅ Type-safe field access
```

## IDE Features

- **Auto-completion**: All protobuf fields show up in autocomplete
- **Go to Definition**: F12 on any proto field jumps to .proto file
- **Error Checking**: TypeScript catches field name typos at compile time
- **Refactoring**: Safe rename operations across all proto usages
- **Hover Documentation**: See proto field types and comments

## Scripts

- `npm run dev` - Run development server with type generation
- `npm run dev-old` - Run old proto-loader version
- `npm run generate-protos` - Generate TypeScript proto files
- `npm run build` - Build for production
- `npm run clean` - Clean build artifacts

## Technology Stack

- **@protobuf-ts**: Modern TypeScript protobuf generator
- **@protobuf-ts/grpc-transport**: Type-safe gRPC transport
- **protoc**: Native Protocol Buffer compiler
- **Full TypeScript**: Complete type safety throughout

## Comparison

| Feature | proto-loader | protobuf-ts |
|---------|-------------|-------------|
| Type Safety | ❌ Runtime only | ✅ Compile-time |
| IntelliSense | ❌ Limited | ✅ Full support |
| Go to Definition | ❌ No | ✅ Yes |
| Performance | 🟡 Good | ✅ Better |
| Bundle Size | 🟡 Larger | ✅ Smaller |
| Developer Experience | 🟡 Basic | ✅ Excellent |

The new implementation provides the same REST endpoints but with complete TypeScript type safety and IDE support!