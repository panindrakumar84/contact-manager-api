FROM node:18-alpine AS build
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build
RUN npx node-pg-migrate up -m src/db/migrations   # run migrations during build

FROM node:18-alpine
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install --production

COPY --from=build /usr/src/app/dist ./dist

CMD ["node", "dist/server.js"]
