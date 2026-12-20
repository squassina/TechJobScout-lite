FROM nginx:alpine

# Static app: copy only what the browser loads.
COPY index.html app.js llm-ui.js styles.css /usr/share/nginx/html/
COPY src/ /usr/share/nginx/html/src/

EXPOSE 80