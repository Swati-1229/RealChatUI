import { useState } from "react";

export const useTyping = () => {
    const [isTyping, setIsTyping] = useState(false);
    let timer;

    const startTyping = () => {
        setIsTyping(true);
        clearTimeout(timer);
        timer = setTimeout(() => setIsTyping(false), 1500);
    };

    return { isTyping, startTyping };
};
