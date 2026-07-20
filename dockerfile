FROM node:24-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN corepack enable && corepack prepare pnpm@11.11.0 --activate

RUN pnpm install

COPY . .

EXPOSE 2077

CMD ["sh", "-c", "node setup-env.js && pnpm start:docker"]

# docker build --no-cache -t angular-structure:latest . // build image
# docker compose up --build // up conrainer

# by setup cmd: build image and up container
# pnpm build:docker