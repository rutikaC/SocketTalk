# SocketTalk 💬

SocketTalk is a real-time messaging application built to explore and understand WebSocket communication using Socket.IO. It allows users to exchange messages instantly through a clean and responsive chat interface.

## 🚀 Features

- Real-time messaging using Socket.IO
- Instant message broadcasting between connected clients
- Responsive chat interface
- Separate UI components for chat header, message list, and message input
- Live connection status indicator
- TypeScript for type safety

## 🛠️ Tech Stack

**Frontend**
- React.js
- TypeScript
- Tailwind CSS
- Socket.IO Client

**Backend**
- Node.js
- Express.js
- TypeScript
- Socket.IO

## 📁 Project Structure

```text
SocketTalk/
├── client/
│   └── src/
│       ├── components/
│       ├── socket/
│       ├── types/
│       └── App.tsx
│
└── server/
    └── src/
        └── server.ts
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rutikaC/socketTalk.git
cd socketTalk
```

### 2. Start the backend

```bash
cd server
npm install
npm run dev
```

### 3. Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the frontend URL provided by Vite, usually:

```text
http://localhost:5173
```

## 🎯 Project Goal

The goal of SocketTalk is to understand real-time, bidirectional communication between clients and servers, explore Socket.IO events, and build a practical chat application using the MERN ecosystem.

## 👩‍💻 Author

Rutika Chavhan
