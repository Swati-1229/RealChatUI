import { useChatContext } from "../context/ChatContext";
const formatTime = (timestamp) =>
    new Date(timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });

const MessageList = () => {
    const { state, editMessage, deleteMessage } = useChatContext();
    const messages = state.messages[state.selectedUser];

    const handleEdit = (msg) => {
        const newText = prompt("Edit message", msg.text);
        if (newText) editMessage(msg.id, newText);
    };

    return (
        <div className="flex-1 p-4 overflow-y-auto bg-gray-100">
            {messages.map((msg) => {
                const isMe = msg.sender === "me";

                return (
                    <div
                        key={msg.id}
                        className={`mb-3 ${isMe ? "text-right" : "text-left"}`}
                    >
                        <div
                            className={`inline-block max-w-xs px-4 py-2 rounded-lg shadow
                ${isMe ? "bg-blue-600 text-white" : "bg-white text-gray-800"}`}
                        >
                            <p className="text-sm">{msg.text}</p>

                            {/* ⏰ TIME + EDITED */}
                            <div
                                className={`text-[10px] mt-1 text-right
                  ${isMe ? "text-blue-200" : "text-gray-400"}`}
                            >
                                {formatTime(msg.createdAt)}
                                {msg.editedAt && " • edited"}
                            </div>
                        </div>
                        {isMe && (
                            <div className="text-xs mt-1">
                                <button
                                    onClick={() => handleEdit(msg)}
                                    className="text-yellow-500 mr-2"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => deleteMessage(msg.id)}
                                    className="text-red-500"
                                >
                                    Delete
                                </button>
                            </div>
                        )}
                    </div>
                );
            })}
            {state.typing && (
                <div className="text-sm italic text-gray-500">
                    Typing...
                </div>
            )}
        </div>
    );
};

export default MessageList;
