# 🌀 Circle App — Twitter-Inspired Real-Time Social Platform

[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express.js](https://img.shields.io/badge/Express.js-404d59?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![WebSocket](https://img.shields.io/badge/WebSocket-000000?style=for-the-badge&logo=websocket&logoColor=white)]()

**Circle App** is a web-based **real-time social networking platform** inspired by Twitter, featuring real-time posts, discussion circles, and live user interactions using WebSockets, Redis caching, and Docker for scalable deployment. :contentReference[oaicite:1]{index=1}

---

## ✨ Key Features

- 🚀 **Real-Time Messaging & Posts**  
  Users can post updates and see others’ posts instantly thanks to **WebSocket** integration.

- 👥 **Social Circles**  
  Create, join, and interact within community circles.

- ⚡ **Redis Caching for Performance**  
  Improves response times and handles live events efficiently using **Redis**.

- 🐳 **Dockerized Setup**  
  Environment setup is containerized for reliable local development and scalable deployment.

- 🔐 **Authentication**  
  Secure login and user management.

---

## 🛠️ Tech Stack

### Frontend
- React  
- TypeScript  
- Tailwind CSS  
- shadcn/ui

### Backend
- Express.js  
- PostgreSQL  
- Redis  
- WebSocket (socket.io)  
- Docker

---

## 📂 Project Structure

    ```text
    circle-app/
    ├── backend/                     # Express.js backend API
    │   ├── src/                    # Backend source code
    │   │   ├── controllers/        # Route controllers
    │   │   ├── middlewares/        # Auth & other middleware
    │   │   ├── models/             # Database models
    │   │   ├── routes/             # API routes
    │   │   ├── services/           # Business logic & WebSocket handlers
    │   │   ├── utils/              # Helper utilities
    │   │   └── index.ts            # Server entrypoint
    │   ├── Dockerfile              # Docker config for backend
    │   └── package.json            # Backend dependencies & scripts
    ├── frontend/                   # React frontend app
    │   ├── public/                 # Static assets
    │   ├── src/
    │   │   ├── components/         # Reusable UI components
    │   │   ├── pages/              # App pages & routes
    │   │   ├── services/           # API interaction logic
    │   │   ├── styles/             # Global & utility styles
    │   │   └── index.tsx           # Frontend entrypoint
    │   └── package.json            # Frontend dependencies & scripts
    ├── docker-compose.yml          # Combined Docker setup
    ├── .env.example                # Example environment variables
    └── README.md                  # Project documentation

## 🚀 Getting Started
1. Clone the Repository
   ```bash
   git clone https://github.com/yuanthio/circle-app.git
   cd circle-app
2. Install Dependencies
   Backend & Frontend
   ```bash
   npm install
3. Set Up Environment Variables
   Create a .env file in both backend and frontend (or use .env.example as a reference). Typical variables include:
   ```bash
   # Backend
   PORT=4000
   DATABASE_URL=postgresql://user:password@localhost:5432/circle_app
   REDIS_URL=redis://localhost:6379
   JWT_SECRET=your_secret_key
    
   # Frontend
   REACT_APP_API_URL=http://localhost:4000/api
4. Run with Docker (Recommended)
   If you have Docker & Docker Compose installed:
   ```bash
   docker compose up --build
  This will start:
  Backend API
  Redis
  Frontend app
5. Run in Development
   Backend & Frontend
     ```bash
     npm run dev

## 🎯 Project Goals
Circle App is built to demonstrate:
- Clean and scalable **Full-Stack Architecture** with a clear separation between frontend and backend  
- Real-time communication implementation using **WebSocket** for live updates and interactions  
- High-performance backend design leveraging **Redis** for caching and event handling  
- Production-ready relational database design using **PostgreSQL**  
- Modern, responsive, and accessible UI built with **Tailwind CSS** and **shadcn/ui**  
- Containerized development and deployment workflow using **Docker**  
- Scalable social-media-style system inspired by Twitter, focusing on performance, maintainability, and real-time user experience

