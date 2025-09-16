FROM ghcr.io/puppeteer/puppeteer:21

ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/google-chrome-stable

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

USER pptruser

EXPOSE 3001

CMD ["node", "server.js"]