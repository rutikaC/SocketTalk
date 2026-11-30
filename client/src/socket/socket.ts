import { io } from "socket.io-client";

export const socket = io("https://sockettalk-ag9q.onrender.com", {
    autoConnect: false
})