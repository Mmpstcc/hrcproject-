#build Stage --------
FROM node:18-alpine AS build
WORKDIR /app
# dependency files first (for caching)
COPY package*.json ./
RUN npm install
# Copy source code
COPY . .
# Build frontend
RUN npm run build
# -------- Runtime Stage --------
FROM nginx:alpine

# Remove default nginx website
RUN rm -rf /usr/share/nginx/html/*

# Copy build files
COPY --from=build /app/build /usr/share/nginx/html

# Expose port
EXPOSE 8082

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
