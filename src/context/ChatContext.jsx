import { createContext, useContext, useReducer } from "react";
const ChatContext = createContext(null);
const autoReplies = [
    "Okay 👍",
    "Sure 🙂",
    "Got it!",
    "Let me check",
    "Sounds good",
    "Yes exactly",
];

const getRandomReply = () =>
    autoReplies[Math.floor(Math.random() * autoReplies.length)];
const initialState = {
    users: [
        { id: 1, name: "Swati Kumari", online: true },
        { id: 2, name: "Sikha", online: true },
        { id: 3, name: "Sobha", online: false },
    ],
    selectedUser: 1,
    messages: {
        1: [],
        2: [],
        3: [],
    },
    typing: false,
};
const chatReducer = (state, action) => {
    switch (action.type) {
        case "SEND_MESSAGE":
            return {
                ...state,
                messages: {
                    ...state.messages,
                    [state.selectedUser]: [
                        ...state.messages[state.selectedUser],
                        action.payload,
                    ],
                },
            };
        case "SELECT_USER":
            return {
                ...state,
                selectedUser: action.payload,
                users: state.users.map((user) => ({
                    ...user,
                    online: user.id === action.payload, // sirf clicked user online
                })),
            };
        case "EDIT_MESSAGE":
            return {
                ...state,
                messages: {
                    ...state.messages,
                    [state.selectedUser]: state.messages[state.selectedUser].map((msg) =>
                        msg.id === action.payload.id
                            ? { ...msg, text: action.payload.text, editedAt: Date.now() }
                            : msg
                    ),
                },
            };

        case "DELETE_MESSAGE":
            return {
                ...state,
                messages: {
                    ...state.messages,
                    [state.selectedUser]: state.messages[state.selectedUser].filter(
                        (msg) => msg.id !== action.payload
                    ),
                },
            };

        case "SET_TYPING":
            return {
                ...state,
                typing: action.payload,
            };

        default:
            return state;
    }
};
export const ChatProvider = ({ children }) => {
    const [state, dispatch] = useReducer(chatReducer, initialState);
    const selectUser = (userId) => {
        dispatch({ type: "SELECT_USER", payload: userId });
    };

    const sendMessage = (text) => {
        if (!text.trim()) return;

        dispatch({
            type: "SEND_MESSAGE",
            payload: {
                id: Date.now(),
                text,
                sender: "me",
                createdAt: Date.now(),
            },
        });

        dispatch({ type: "SET_TYPING", payload: true });

        setTimeout(() => {
            dispatch({
                type: "SEND_MESSAGE",
                payload: {
                    id: Date.now() + 1,
                    text: getRandomReply(),
                    sender: "them",
                    createdAt: Date.now(),
                },
            });
            dispatch({ type: "SET_TYPING", payload: false });
        }, 1200);
    };

    const editMessage = (id, text) => {
        if (!text.trim()) return;
        dispatch({ type: "EDIT_MESSAGE", payload: { id, text } });
    };

    const deleteMessage = (id) => {
        dispatch({ type: "DELETE_MESSAGE", payload: id });
    };
    return (
        <ChatContext.Provider
            value={{
                state,
                users: state.users,
                selectedUser: state.selectedUser,
                messages: state.messages[state.selectedUser],
                typing: state.typing,
                selectUser,
                sendMessage,
                editMessage,
                deleteMessage,
            }}
        >
            {children}
        </ChatContext.Provider>
    );
};

export const useChatContext = () => useContext(ChatContext);
