
import { useEffect, useState } from "react";
import { socket } from "./socket/socket";

import ChatHeaders from "./components/ChatHeaders";
import MessageInput from "./components/MessageInput";
import MessageList from "./components/MessageList";

import type { Message } from "./types/Messages";

function App() {
    const [isConnected, setIsConnected] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);

    useEffect(() => {

       
        const handleConnect = () => {
            console.log("Connected:", socket.id);
            setIsConnected(true);
        };

        // Disconnection event
        const handleDisconnect = () => {
            console.log("Disconnected:", socket.id);
            setIsConnected(false);
        };

        
        const handleReceiveMessage = (newMessage: string) => {
            setMessages((prevMessages) => [
                ...prevMessages,
                {
                    sender: "Friend",
                    text: newMessage
                }
            ]);
        };

       
        socket.on("connect", handleConnect);
        socket.on("disconnect", handleDisconnect);
        socket.on("receive-message", handleReceiveMessage);

      
        socket.connect();

     
        return () => {
            socket.off("connect", handleConnect);
            socket.off("disconnect", handleDisconnect);
            socket.off("receive-message", handleReceiveMessage);

            socket.disconnect();
        };

    }, []);

  
    const handleSendMessage = (newMessage: string) => {
        setMessages((prevMessages) => [
            ...prevMessages,
            {
                sender: "You",
                text: newMessage
            }
        ]);

        socket.emit("send-message", newMessage);
    };

    return (
        <div className="flex h-screen flex-col bg-slate-950">

            <ChatHeaders isConnected={isConnected} />

            <MessageList message={messages} />

            <MessageInput onSendMessage={handleSendMessage} />

        </div>
    );
}

export default App;
