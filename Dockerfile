FROM node:18-alpine

# Create app directory
WORKDIR /app

# copy package.json & package-lock if present
COPY package*.json ./

# install deps
RUN npm ci --only=production

# copy app files
COPY . .

# expose port
EXPOSE 3000

# run
CMD ["node", "index.js"]
