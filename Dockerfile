FROM node:24-alpine
WORKDIR /app
COPY server.mjs index.html lessons.json ./
COPY audio ./audio
USER node
EXPOSE 8080
CMD ["node","server.mjs"]
