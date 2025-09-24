FROM python:3.11-slim

WORKDIR /app

RUN apt-get update && apt-get install -y \
    curl \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 50051
HEALTHCHECK --interval=10s --timeout=5s --start-period=30s --retries=3 \
    CMD python -c "import grpc; channel = grpc.insecure_channel('localhost:50051'); channel.unary_unary('/grpc.reflection.v1alpha.ServerReflection/ServerReflectionInfo', request_serializer=lambda x: x, response_deserializer=lambda x: x)('', timeout=1)" || exit 1

CMD ["python", "grpc_server.py"]