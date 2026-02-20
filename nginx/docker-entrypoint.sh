#!/bin/sh
set -e

# Generate SSL certificates if they don't exist
if [ ! -f "/etc/nginx/ssl/selfsigned.crt" ] || [ ! -f "/etc/nginx/ssl/selfsigned.key" ]; then
    echo "Generating SSL certificates..."
    mkdir -p /etc/nginx/ssl
    openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
        -keyout /etc/nginx/ssl/selfsigned.key \
        -out /etc/nginx/ssl/selfsigned.crt \
        -subj "/C=FR/ST=State/L=City/O=Organization/CN=parcattraction"
    echo "SSL certificates generated successfully!"
fi

# Start nginx
exec nginx -g 'daemon off;'
