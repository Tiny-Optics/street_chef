# Use Node.js LTS version
FROM node:20-alpine

# Install Expo CLI globally
RUN npm install -g expo-cli

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application
COPY . .

# Expose Expo dev server ports
# Metro bundler and Expo dev tools
EXPOSE 8083 19020 19021 19022

# Set environment variables for Expo
ENV EXPO_DEVTOOLS_LISTEN_ADDRESS=0.0.0.0
ENV REACT_NATIVE_PACKAGER_HOSTNAME=0.0.0.0
ENV RCT_METRO_PORT=8083

# Start Expo with custom port
CMD ["npx", "expo", "start", "--port", "8083"]

