import type { Message } from "../types/Messages";

type MessageListProps = {
  message: Message[];
};

const MessageList = ({ message }: MessageListProps) => {
  return (
    <div className="flex-1 w-full overflow-auto bg-slate-950 px-3 sm:px-6">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
        {message.length === 0 ? (
          <div className="flex flex-1 items-center justify-center py-20">
            <div className="text-center">
              <h2 className="text-lg font-semibold text-white">
                No messages yet
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Start a conversation!
              </p>
            </div>
          </div>
        ) : (
          message.map((msg, index) => {
            const isOwnMessage = msg.sender === "You";
            return (
              <div
                key={index}
                className={`flex w-full ${
                  isOwnMessage ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm sm:max-w-[70%] ${
                    isOwnMessage
                      ? "rounded-br-sm bg-blue-600 text-white"
                      : "rounded-bl-sm border border-slate-700 bg-slate-800 text-slate-100"
                  }`}
                >
                  <p
                    className={`mb-1 text-xs font-semibold ${
                      isOwnMessage ? "text-blue-100" : "text-slate-400"
                    }`}
                  >
                    {msg.sender}
                  </p>
                  <p className="break-words whitespace-pre-wrap text-sm leading-relaxed sm:text-base">
                    {msg.text}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default MessageList;
