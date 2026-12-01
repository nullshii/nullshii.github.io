#!/bin/sh
# Runs from the nginx image entrypoint before nginx starts.
# If certificates exist, enable the HTTPS server and turn port 80 into a redirect.
# Otherwise keep plain HTTP (local runs, or before the first certbot issuance).
set -eu

TLS_CERT_DIR="${TLS_CERT_DIR:-/etc/letsencrypt/live/${SERVER_NAME}}"
export SERVER_NAME TLS_CERT_DIR

if [ -f "$TLS_CERT_DIR/fullchain.pem" ] && [ -f "$TLS_CERT_DIR/privkey.pem" ]; then
  vars='${SERVER_NAME} ${TLS_CERT_DIR}'
  envsubst "$vars" < /etc/nginx/tls/https.conf.template > /etc/nginx/conf.d/https.conf
  envsubst "$vars" < /etc/nginx/tls/http-redirect.conf.template > /etc/nginx/conf.d/default.conf
  echo "40-enable-tls: HTTPS enabled for ${SERVER_NAME} (certs in ${TLS_CERT_DIR})"

  # Pick up renewed certificates: reload nginx twice a day.
  ( while sleep 43200; do nginx -s reload; done ) &
else
  echo "40-enable-tls: no certificates in ${TLS_CERT_DIR}, serving HTTP only"
fi
