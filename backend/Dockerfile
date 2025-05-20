# Step 1: Build the TypeScript backend
FROM node:20 AS builder
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY tsconfig*.json ./
COPY src ./src
RUN npm run build

# Step 2: Run backend from dist/
FROM node:20-slim
WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY package*.json ./
RUN npm install --omit=dev

ENV NODE_ENV=production
EXPOSE 8080

CMD ["node", "dist/server.js"]
