import UserList from "./components/UserList";
import ChatWindow from "./components/ChatWindow";
import { ChatProvider } from "./context/ChatContext";

const App = () => {
  return (
    <div className="h-screen flex">
      <ChatProvider >
        <UserList />
        <ChatWindow />
      </ChatProvider>

    </div>
  );
};

export default App;
