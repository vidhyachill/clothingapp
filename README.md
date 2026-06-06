# StyleHub Clothing Store Frontend

Simple React frontend app for Docker and DevOps practice.

## Run locally

```bash
npm install
npm run dev
```

## Build Docker Image

```bash
docker build -t cloth-store-app .
```

## Run Docker Container

```bash
docker run -d -p 8080:80 cloth-store-app
```

Open:
http://localhost:8080

## Run with Docker Compose

```bash
docker-compose up -d
```