# SocketTalk 💬

SocketTalk is a real-time chat application built to explore and understand WebSocket communication using Socket.IO.

The application allows users to exchange messages instantly, while PostgreSQL stores messages so that previous conversations remain available when the application is reopened.

## 🚀 Features

- Real-time messaging using Socket.IO
- Persistent message storage using PostgreSQL
- Fetch previously stored messages when the application loads
- Live connection status
- Responsive chat interface
- TypeScript on both frontend and backend

## 🛠️ Tech Stack

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS
- Socket.IO Client

**Backend**
- Node.js
- Express.js
- TypeScript
- Socket.IO

**Database**
- PostgreSQL

## 📁 Project Structure

```text
SocketTalk/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── socket/
│   │   ├── types/
│   │   └── App.tsx
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── services/
│   │   └── server.ts
│   ├── .env
│   └── package.json
│
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rutikaC/socketTalk.git

cd socketTalk
```

### 2. Setup the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=socket_talk_db
```

### 3. Create the PostgreSQL database

Create a database named:

```sql
CREATE DATABASE socket_talk_db;
```

Create the messages table:

```sql
CREATE TABLE public.messages (
    id SERIAL PRIMARY KEY,
    sender_id VARCHAR(100) NOT NULL,
    text TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

Make sure the database user configured in `.env` has the required table and sequence permissions.

### 4. Start the backend

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 5. Setup the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## 🔄 How It Works

1. The React frontend connects to the backend using Socket.IO.
2. When a user sends a message, the frontend emits a `send-message` event.
3. The backend receives the message and saves it in PostgreSQL.
4. After saving, the backend broadcasts the message using `receive-message`.
5. The frontend updates the chat interface in real time.
6. When the application loads, it requests previous messages through the Express API.

## 📡 API Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/messages` | Fetch previously stored messages |

## 🔌 Socket.IO Events

| Event | Direction | Purpose |
|---|---|---|
| `send-message` | Client → Server | Send a new message |
| `receive-message` | Server → Client | Receive a saved message |
| `connect` | Socket.IO | Handle successful connection |
| `disconnect` | Socket.IO | Handle disconnection |
| `message-error` | Server → Client | Notify about a message-saving failure |

## 🎯 Project Goal

The main goal of SocketTalk is to gain practical experience with real-time communication, Socket.IO events, backend integration, and persistent database storage.

This is a learning project focused on understanding how real-time messaging works in a full-stack application.

---

**Built with ❤️ while learning Socket.IO and full-stack development.**
