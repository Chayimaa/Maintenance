#!/bin/bash
# Script to generate self-signed SSL certificates for nginx

if [ ! -f "ssl/selfsigned.crt" ] || [ ! -f "ssl/selfsigned.key" ]; then
    echo "Generating SSL certificates..."
    mkdir -p ssl
    openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
        -keyout ssl/selfsigned.key \
        -out ssl/selfsigned.crt \
        -subj "/C=FR/ST=State/L=City/O=Organization/CN=parcattraction"
    echo "SSL certificates generated successfully!"
else
    echo "SSL certificates already exist."
fi
