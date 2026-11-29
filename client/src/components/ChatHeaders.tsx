
type ChatHeaderProps = {
  isConnected: boolean;
}
const ChatHeaders = ({isConnected}: ChatHeaderProps) => {
  return (
    <header className="w-full flex items-center justify-between px-6 py-4 
    bg-slate-900 border-b border-slate-700">

      <div>
          <h1 className="text-2xl font-bold text-white">
            SocketTalk
          </h1>

          <p className="text-sm text-slate-400">
            Real-time messaging
          </p>
      </div>

      <div className="flex items-center gap-2">
        <span className={`h-2.5 w-2.5 rounded-full ${
          isConnected ? "bg-green-500" : "bg-red-500"
        }`}>

        </span>

        <span className="text-sm text-slate-300">
        {isConnected ? "Connected" : "Disconnected"}
        </span>
      </div>
    </header>
  )
}

export default ChatHeaders
