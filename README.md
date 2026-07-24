# AngularStructure

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.3.

## Development server

To start a local development server, run:

```bash
pnpm run start
```

to start a local development via docker (build image and up container)

```bash
pnpm build:docker
```

```bash up just container
docker compose up
```

```bash with env
set BUILD_ENV=dev && docker compose up -d --build
```

```ng-service-docker
npx http-server -p 8081 -c-1 dist/browser
```
