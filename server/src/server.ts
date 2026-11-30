
import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { pool, connectDB } from "./config/db.js";
import { saveMessage } from "./services/messageServices.js";
import cors from "cors"

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(cors({
    origin: "http://localhost:5173"
}))

const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

app.get("/api/messages", async(req, res) => {
    try {
        const result = await pool.query(
            `SELECT id, sender_id, text, created_at
            FROM messages
            ORDER BY created_at ASC , id ASC`
        );

        res.json(result.rows);
    } catch (error) {
        console.log("Error fetching messages:", error);
        res.status(500).json({
            message:"Failed to fetch messages"
        })
    }
});

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("send-message", async(message: string) => {
        try {
            console.log("Received message:", message);
    
            const savedMessage = await saveMessage(socket.id, message);
    
            io.emit("receive-message", savedMessage);
            
        } catch (error) {
            console.log("Error saving message:", error);

            socket.emit("message-error", "Message could not be saved")
        }
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

const startServer = async () => {
    try {
        await connectDB();

        httpServer.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
    }
};

httpServer.listen(port, "0.0.0.0", () => {
    console.log(`Server runing on port ${port}`);
})
startServer();
