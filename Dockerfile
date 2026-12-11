FROM node:26.15.0-alpine

ENV NODE_ENV=production \
    PORT=3000

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY . .

# The image's built-in non-root user.
USER node

EXPOSE 3000
CMD ["node", "server.js"]
