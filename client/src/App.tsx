import { useEffect, useState } from "react";
import { socket } from "./socket/socket";

import ChatHeaders from "./components/ChatHeaders";
import MessageInput from "./components/MessageInput";
import MessageList from "./components/MessageList";

import type { Message } from "./types/Messages";

function App() {
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentUserId, setCurrentUserId] = useState("");


  const fetchMessages = async() => {
    try {
      const response = await fetch("https://sockettalk-ag9q.onrender.com/api/messages");

      if(!response.ok){
        throw new Error("Failed to fetch messages");
      }

      const data: Message[] = await response.json();
      

      setMessages(data);
    } catch (error) {
      console.log("Error fetching message:", error);
    }
  }


  useEffect(() => {
    fetchMessages();
    const handleConnect = () => {
      console.log("Connected:", socket.id);
      setIsConnected(true);
      setCurrentUserId(socket.id ?? "");
    };


    const handleDisconnect = () => {
      console.log("Disconnected:", socket.id);
      setIsConnected(false);
    };

    const handleReceiveMessage = (newMessage: Message) => {
      setMessages((prevMessages) => [...prevMessages, newMessage]);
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
    socket.emit("send-message", newMessage);
};

  return (
    <div className="flex h-screen flex-col bg-slate-950">
      <ChatHeaders isConnected={isConnected} />

      <MessageList 
      message={messages}
       currentUserId={socket.id ?? ""} />

      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
}

export default App;
