# -------- 1) Build stage --------
FROM node:20-alpine AS builder

WORKDIR /app

# Install deps
COPY package*.json ./
RUN npm install

# Copy source and build
COPY . .
RUN npm run build

# -------- 2) Run stage --------
FROM node:20-alpine AS runner

WORKDIR /app

# Only copy what we need
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# The port Nest listens on
EXPOSE 3000

CMD ["node", "dist/main.js"]
