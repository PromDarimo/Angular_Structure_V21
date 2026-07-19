FROM node:24-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml* ./

RUN corepack enable
RUN pnpm install

COPY . .

EXPOSE 4200

CMD ["sh", "-c", "node setup-env.js && pnpm start"]

# docker build --no-cache -t angular-structure:latest . // build image
# docker compose up --build // up conrainer
