FROM node:22-alpine AS builder

WORKDIR /app

ARG VITE_API_BASE_URL=/api
ARG VITE_REVERB_APP_KEY=local-dev-reverb-key
ARG VITE_REVERB_HOST=localhost
ARG VITE_REVERB_PORT=8080
ARG VITE_REVERB_SCHEME=http

ENV VITE_API_BASE_URL=${VITE_API_BASE_URL} \
    VITE_REVERB_APP_KEY=${VITE_REVERB_APP_KEY} \
    VITE_REVERB_HOST=${VITE_REVERB_HOST} \
    VITE_REVERB_PORT=${VITE_REVERB_PORT} \
    VITE_REVERB_SCHEME=${VITE_REVERB_SCHEME}

COPY . .

RUN mkdir -p /app/dist \
    && if [ -f package.json ]; then \
         if [ -f package-lock.json ]; then npm ci; else npm install; fi \
         && npm run build; \
       else \
         printf '%s\n' \
           '<!doctype html>' \
           '<html lang="en" data-theme="dark">' \
           '<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' \
           '<title>Truncgil Hackathon — Frontend Standby</title></head>' \
           '<body style="margin:0;background:#080c16;color:#f4f7ff;font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh">' \
           '<main style="text-align:center;padding:24px"><h1>Truncgil Hackathon</h1><p>Frontend container healthy (standby mode until SPA merge).</p></main>' \
           '</body></html>' > /app/dist/index.html; \
       fi \
    && if [ ! -f /app/dist/embed.js ]; then \
         printf '%s\n' \
           '/* Truncgil Hackathon Standby Embed Stub (Zero Client Secrets, No Iframe) */' \
           '(function () {' \
           '  "use strict";' \
           '  window.TruncgilHackathonEmbed = Object.freeze({ mode: "standby", status: "ok", iframeAllowed: false });' \
           '})();' > /app/dist/embed.js; \
       fi

FROM nginx:1.27-alpine AS runtime

COPY --from=builder /app/dist/ /usr/share/nginx/html/

RUN printf '%s\n' \
      'server {' \
      '    listen 80;' \
      '    server_name _;' \
      '    root /usr/share/nginx/html;' \
      '    index index.html;' \
      '' \
      '    location = /healthz {' \
      '        access_log off;' \
      '        default_type application/json;' \
      '        return 200 "{\"service\":\"frontend\",\"status\":\"ok\"}\n";' \
      '    }' \
      '' \
      '    location = /embed.js {' \
      '        default_type application/javascript;' \
      '        charset utf-8;' \
      '        add_header X-Content-Type-Options "nosniff" always;' \
      '        add_header X-Frame-Options "DENY" always;' \
      '        add_header Content-Security-Policy "frame-ancestors '\''none'\''" always;' \
      '        add_header Cache-Control "public, max-age=300" always;' \
      '        try_files /embed.js =404;' \
      '    }' \
      '' \
      '    location / {' \
      '        try_files $uri $uri/ /index.html;' \
      '    }' \
      '}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
