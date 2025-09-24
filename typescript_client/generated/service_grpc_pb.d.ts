// package: grpcserver
// file: service.proto

/* tslint:disable */
/* eslint-disable */

import * as grpc from "@grpc/grpc-js";
import * as service_pb from "./service_pb";

interface IDataServiceService extends grpc.ServiceDefinition<grpc.UntypedServiceImplementation> {
    getOneOffData: IDataServiceService_IGetOneOffData;
    getStreamingData: IDataServiceService_IGetStreamingData;
}

interface IDataServiceService_IGetOneOffData extends grpc.MethodDefinition<service_pb.OneOffRequest, service_pb.OneOffResponse> {
    path: "/grpcserver.DataService/GetOneOffData";
    requestStream: false;
    responseStream: false;
    requestSerialize: grpc.serialize<service_pb.OneOffRequest>;
    requestDeserialize: grpc.deserialize<service_pb.OneOffRequest>;
    responseSerialize: grpc.serialize<service_pb.OneOffResponse>;
    responseDeserialize: grpc.deserialize<service_pb.OneOffResponse>;
}
interface IDataServiceService_IGetStreamingData extends grpc.MethodDefinition<service_pb.StreamingRequest, service_pb.StreamingResponse> {
    path: "/grpcserver.DataService/GetStreamingData";
    requestStream: false;
    responseStream: true;
    requestSerialize: grpc.serialize<service_pb.StreamingRequest>;
    requestDeserialize: grpc.deserialize<service_pb.StreamingRequest>;
    responseSerialize: grpc.serialize<service_pb.StreamingResponse>;
    responseDeserialize: grpc.deserialize<service_pb.StreamingResponse>;
}

export const DataServiceService: IDataServiceService;

export interface IDataServiceServer extends grpc.UntypedServiceImplementation {
    getOneOffData: grpc.handleUnaryCall<service_pb.OneOffRequest, service_pb.OneOffResponse>;
    getStreamingData: grpc.handleServerStreamingCall<service_pb.StreamingRequest, service_pb.StreamingResponse>;
}

export interface IDataServiceClient {
    getOneOffData(request: service_pb.OneOffRequest, callback: (error: grpc.ServiceError | null, response: service_pb.OneOffResponse) => void): grpc.ClientUnaryCall;
    getOneOffData(request: service_pb.OneOffRequest, metadata: grpc.Metadata, callback: (error: grpc.ServiceError | null, response: service_pb.OneOffResponse) => void): grpc.ClientUnaryCall;
    getOneOffData(request: service_pb.OneOffRequest, metadata: grpc.Metadata, options: Partial<grpc.CallOptions>, callback: (error: grpc.ServiceError | null, response: service_pb.OneOffResponse) => void): grpc.ClientUnaryCall;
    getStreamingData(request: service_pb.StreamingRequest, options?: Partial<grpc.CallOptions>): grpc.ClientReadableStream<service_pb.StreamingResponse>;
    getStreamingData(request: service_pb.StreamingRequest, metadata?: grpc.Metadata, options?: Partial<grpc.CallOptions>): grpc.ClientReadableStream<service_pb.StreamingResponse>;
}

export class DataServiceClient extends grpc.Client implements IDataServiceClient {
    constructor(address: string, credentials: grpc.ChannelCredentials, options?: Partial<grpc.ClientOptions>);
    public getOneOffData(request: service_pb.OneOffRequest, callback: (error: grpc.ServiceError | null, response: service_pb.OneOffResponse) => void): grpc.ClientUnaryCall;
    public getOneOffData(request: service_pb.OneOffRequest, metadata: grpc.Metadata, callback: (error: grpc.ServiceError | null, response: service_pb.OneOffResponse) => void): grpc.ClientUnaryCall;
    public getOneOffData(request: service_pb.OneOffRequest, metadata: grpc.Metadata, options: Partial<grpc.CallOptions>, callback: (error: grpc.ServiceError | null, response: service_pb.OneOffResponse) => void): grpc.ClientUnaryCall;
    public getStreamingData(request: service_pb.StreamingRequest, options?: Partial<grpc.CallOptions>): grpc.ClientReadableStream<service_pb.StreamingResponse>;
    public getStreamingData(request: service_pb.StreamingRequest, metadata?: grpc.Metadata, options?: Partial<grpc.CallOptions>): grpc.ClientReadableStream<service_pb.StreamingResponse>;
}
