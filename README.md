# clothingapp
StyleHub Clothing Store Frontend

A simple React-based Clothing Store frontend application built using Vite and containerized using Docker. This project is ideal for learning Docker, CI/CD pipelines, Kubernetes deployments, and DevOps practices.


Features

* React + Vite Frontend
* Responsive Clothing Store UI
* Product Cards
* Hero Banner Section
* Dockerized Application
* Nginx Production Server
* Ready for GitHub Integration
* Ready for CI/CD and Kubernetes Deployment


Project Structure

text
cloth-store-frontend/
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── public/
│
├── Dockerfile
├── docker-compose.yml
├── package.json
├── vite.config.js
└── README.md



Prerequisites

Install the following tools before running the application:

* Node.js 18+
* npm
* Docker Desktop
* Git


Clone Repository

bash
git clone https://github.com/<your-github-username>/cloth-store-frontend.git

cd cloth-store-frontend



Run Application Locally

Install dependencies:

bash
npm install


Start development server:

bash
npm run dev


Application URL:

text
http://localhost:5173



Build Production Assets

bash
npm run build


Generated files will be available inside:

text
dist/



Docker Build

Build Docker image:

bash
docker build -t cloth-store-app .


Verify image:

bash
docker images



Run Docker Container

Start container:

bash
docker run -d -p 8080:80 --name cloth-store cloth-store-app


Verify running containers:

bash
docker ps


Application URL:

text
http://localhost:8080



Docker Compose

Start application:

bash
docker compose up -d


Stop application:

bash
docker compose down



Useful Docker Commands

View running containers:

bash
docker ps


View all containers:

bash
docker ps -a


View logs:

bash
docker logs cloth-store


Stop container:

bash
docker stop cloth-store


Remove container:

bash
docker rm cloth-store


Remove image:

bash
docker rmi cloth-store-app



CI/CD Use Cases

This project can be used for learning:

* Docker
* Docker Hub
* GitHub Actions
* Jenkins Pipelines
* Kubernetes
* Helm Charts
* ArgoCD
* AWS EC2 Deployments
* Azure Container Apps
* Nginx Reverse Proxy
* DevOps Automation


Technology Stack

* React 18
* Vite
* HTML5
* CSS3
* Docker
* Nginx


Author

vidhya


