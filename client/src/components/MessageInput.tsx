import {useState, type KeyboardEvent} from "react";

type MessageInputProps = {
    onSendMessage: (message: string) => void;
}

const MessageInput = ({onSendMessage}: MessageInputProps) => {
    const [message, setMessage] = useState("");
    
    const handleSend = () => {
        if(!message.trim()) return;

        onSendMessage(message.trim());
        setMessage("");
    }

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if(e.key === "Enter") {
            handleSend();
        }
    }
   return (
        <div className="w-full border-t border-slate-700 bg-slate-900 p-3 sm:p-4">
            <div className="mx-auto flex w-full max-w-4xl items-center gap-2 sm:gap-3">

                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type your message..."
                    className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-800 px-3 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 sm:px-4 sm:text-base"
                />

                <button
                    type="button"
                    onClick={handleSend}
                    disabled={!message.trim()}
                    className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50 sm:px-6 sm:text-base"
                >
                    <span>Send</span>
                   
                </button>

            </div>
        </div>
    );
}

export default MessageInput
