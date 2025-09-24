// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('@grpc/grpc-js');
var service_pb = require('./service_pb.js');

function serialize_grpcserver_OneOffRequest(arg) {
  if (!(arg instanceof service_pb.OneOffRequest)) {
    throw new Error('Expected argument of type grpcserver.OneOffRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_grpcserver_OneOffRequest(buffer_arg) {
  return service_pb.OneOffRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_grpcserver_OneOffResponse(arg) {
  if (!(arg instanceof service_pb.OneOffResponse)) {
    throw new Error('Expected argument of type grpcserver.OneOffResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_grpcserver_OneOffResponse(buffer_arg) {
  return service_pb.OneOffResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_grpcserver_StreamingRequest(arg) {
  if (!(arg instanceof service_pb.StreamingRequest)) {
    throw new Error('Expected argument of type grpcserver.StreamingRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_grpcserver_StreamingRequest(buffer_arg) {
  return service_pb.StreamingRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_grpcserver_StreamingResponse(arg) {
  if (!(arg instanceof service_pb.StreamingResponse)) {
    throw new Error('Expected argument of type grpcserver.StreamingResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_grpcserver_StreamingResponse(buffer_arg) {
  return service_pb.StreamingResponse.deserializeBinary(new Uint8Array(buffer_arg));
}


// Service definition
var DataServiceService = exports.DataServiceService = {
  // Unary RPC - returns a single response
getOneOffData: {
    path: '/grpcserver.DataService/GetOneOffData',
    requestStream: false,
    responseStream: false,
    requestType: service_pb.OneOffRequest,
    responseType: service_pb.OneOffResponse,
    requestSerialize: serialize_grpcserver_OneOffRequest,
    requestDeserialize: deserialize_grpcserver_OneOffRequest,
    responseSerialize: serialize_grpcserver_OneOffResponse,
    responseDeserialize: deserialize_grpcserver_OneOffResponse,
  },
  // Server streaming RPC - returns a stream of data chunks
getStreamingData: {
    path: '/grpcserver.DataService/GetStreamingData',
    requestStream: false,
    responseStream: true,
    requestType: service_pb.StreamingRequest,
    responseType: service_pb.StreamingResponse,
    requestSerialize: serialize_grpcserver_StreamingRequest,
    requestDeserialize: deserialize_grpcserver_StreamingRequest,
    responseSerialize: serialize_grpcserver_StreamingResponse,
    responseDeserialize: deserialize_grpcserver_StreamingResponse,
  },
};

exports.DataServiceClient = grpc.makeGenericClientConstructor(DataServiceService, 'DataService');
