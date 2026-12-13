# SWE-x-AI — zero runtime dependencies, so no npm install layer is needed.
FROM node:22-alpine

ENV NODE_ENV=production \
    PORT=3000 \
    HOST=0.0.0.0

WORKDIR /app

# Copy only what the server needs (explicit paths: .env, tests, docs and
# .git can never leak into the image).
COPY package.json server.js ./
COPY public ./public

# Run as the unprivileged user bundled with the Node image.
USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
