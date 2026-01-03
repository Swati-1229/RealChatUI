import { useState } from "react";
import { useChatContext } from "../context/ChatContext";

const MessageInput = () => {
    const [text, setText] = useState("");
    const { sendMessage } = useChatContext();

    const handleSend = () => {
        sendMessage(text);
        setText("");
    };

    return (
        <div className="p-4 border-t flex gap-2">
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="flex-1 border p-2"
                placeholder="Type message..."
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
                onClick={handleSend}
                className="bg-blue-500 text-white px-4"
            >
                Send
            </button>
        </div>
    );
};

export default MessageInput;
