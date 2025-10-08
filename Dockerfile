FROM node:18-alpine

RUN apk update && apk upgrade && \
    apk add --no-cache bash chromium

ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser

RUN mkdir -p /home/node/app/node_modules && chown -R node:node /home/node/app

WORKDIR /home/node/app

USER node

COPY --chown=node:node . .

RUN npm install

RUN npm run build:dist

RUN find ./ -mindepth 1 ! -regex '^./dist.*' ! -regex '^./node_modules.*' ! -wholename './package.json' -delete; \
    mv dist/* .; \
    rm -fr dist

EXPOSE 8007

CMD [ "node", "index.js" ]