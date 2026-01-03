import { useChatContext } from "../context/ChatContext";

const TypingIndicator = () => {
    const { state } = useChatContext();

    if (!state.typing) return null;

    return (
        <div className="px-4 py-1 text-sm text-gray-400 italic">
            Typing...
        </div>
    );
};

export default TypingIndicator;
