import { useChatContext } from "../context/ChatContext";

const UserList = () => {
    const { state, selectUser } = useChatContext();
    const { users, selectedUser } = state;

    return (
        <div className="w-64 border-r">
            {users.map((user) => (
                <div
                    key={user.id}
                    onClick={() => selectUser(user.id)}
                    className={`p-4 cursor-pointer border-b
            ${selectedUser === user.id ? "bg-green-100" : ""}`}
                >
                    <div className="flex justify-between items-center">
                        <span>{user.name}</span>

                        <span
                            className={`w-2 h-2 rounded-full
                ${user.online ? "bg-green-500" : "bg-gray-400"}`}
                        />
                    </div>

                    <p className="text-xs">
                        {user.online ? "Online" : "Offline"}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default UserList;


