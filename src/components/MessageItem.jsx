const MessageItem = ({ message }) => {
    const isMe = message.sender === "me";

    return (
        <div className={`flex mb-2 ${isMe ? "justify-end" : "justify-start"}`}>
            <div
                className={`px-4 py-2 rounded-lg max-w-xs text-sm ${isMe
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "bg-white text-gray-800 rounded-bl-none"
                    }`}
            >
                {message.text}
                <div className="text-[10px] opacity-60 mt-1 text-right">
                    {message.time}
                </div>
            </div>
        </div>
    );
};

export default MessageItem;
