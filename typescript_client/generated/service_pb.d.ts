// package: grpcserver
// file: service.proto

/* tslint:disable */
/* eslint-disable */

import * as jspb from "google-protobuf";

export class OneOffRequest extends jspb.Message { 

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): OneOffRequest.AsObject;
    static toObject(includeInstance: boolean, msg: OneOffRequest): OneOffRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: OneOffRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): OneOffRequest;
    static deserializeBinaryFromReader(message: OneOffRequest, reader: jspb.BinaryReader): OneOffRequest;
}

export namespace OneOffRequest {
    export type AsObject = {
    }
}

export class OneOffResponse extends jspb.Message { 
    getFoo(): string;
    setFoo(value: string): OneOffResponse;
    getStatus(): string;
    setStatus(value: string): OneOffResponse;
    getStatuscode(): number;
    setStatuscode(value: number): OneOffResponse;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): OneOffResponse.AsObject;
    static toObject(includeInstance: boolean, msg: OneOffResponse): OneOffResponse.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: OneOffResponse, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): OneOffResponse;
    static deserializeBinaryFromReader(message: OneOffResponse, reader: jspb.BinaryReader): OneOffResponse;
}

export namespace OneOffResponse {
    export type AsObject = {
        foo: string,
        status: string,
        statuscode: number,
    }
}

export class StreamingRequest extends jspb.Message { 

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): StreamingRequest.AsObject;
    static toObject(includeInstance: boolean, msg: StreamingRequest): StreamingRequest.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: StreamingRequest, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): StreamingRequest;
    static deserializeBinaryFromReader(message: StreamingRequest, reader: jspb.BinaryReader): StreamingRequest;
}

export namespace StreamingRequest {
    export type AsObject = {
    }
}

export class StreamingResponse extends jspb.Message { 
    getData(): string;
    setData(value: string): StreamingResponse;
    getTimestamp(): number;
    setTimestamp(value: number): StreamingResponse;
    getChunkNumber(): number;
    setChunkNumber(value: number): StreamingResponse;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): StreamingResponse.AsObject;
    static toObject(includeInstance: boolean, msg: StreamingResponse): StreamingResponse.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: StreamingResponse, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): StreamingResponse;
    static deserializeBinaryFromReader(message: StreamingResponse, reader: jspb.BinaryReader): StreamingResponse;
}

export namespace StreamingResponse {
    export type AsObject = {
        data: string,
        timestamp: number,
        chunkNumber: number,
    }
}
