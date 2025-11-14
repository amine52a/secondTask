# Number Discussions

A full-stack web application for collaborative number computations, inspired by social media discussion threads.

## Features

- **User Authentication**: Register and login with username/password
- **Discussion Threads**: Start computation trees with any number
- **Operations**: Add mathematical operations (addition, subtraction, multiplication, division) to create computation chains
- **Tree Structure**: Reply to any operation result, creating nested computation threads
- **Real-time Updates**: View all discussions and operations in real-time

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Node.js + Express + TypeScript
- **Database**: MongoDB
- **Containerization**: Docker & Docker Compose

## Getting Started

### Prerequisites

- Docker & Docker Compose
- Node.js 20+ (for local development)
- npm or yarn

### Quick Start with Docker

```bash
# Clone the repository
git clone <repository-url>
cd number-discussions

# Start all services
docker-compose up

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000