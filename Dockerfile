# Use the official Node.js image for building the app
FROM node:20.12.2 AS builder

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the Vite app for production
RUN npm run build

# Explicitly copy static assets
RUN mkdir -p /app/dist/static && cp -r /app/static /app/dist/

# Use Nginx to serve the built app
FROM nginx:alpine

# Copy the built files from builder stage to Nginx HTML directory
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy the Nginx configuration file
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 8080
EXPOSE 8080

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
