import express from "express"
import { createServer } from "node:http";
import { Server } from "socket.io";

const app = express();
const port = 5000;

const httpServer = createServer(app);


const io = new Server(httpServer, {
    cors:{
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
})
app.get("/", (req, res) => {
    res.send("server is working");
})

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("send-message", (message: string) => {
        console.log("Recevied message:", message)

        socket.broadcast.emit("receive-message", message);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

httpServer.listen(port, () => {
    console.log(`Server is up and runing now on ${port}`);
})