import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import TypingIndicator from "./TypingIndicator";

const ChatWindow = () => {
    return (
        <div className="flex-1 flex flex-col">
            <MessageList />
            {/* <TypingIndicator /> */}
            <MessageInput />
        </div>
    );
};

export default ChatWindow;
