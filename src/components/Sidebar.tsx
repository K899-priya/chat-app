import { FaUserCircle } from "react-icons/fa";

const users: string[] = ["user1", "user2", "user3"];

export default function Sidebar() {
  return (
    <div className="w-1/4 bg-gray-800 p-4">
      <h2 className="text-xl mb-4">Chats</h2>

      {users.map((user) => (
        <div
          key={user}
          className="flex items-center gap-3 p-2 hover:bg-gray-700 rounded cursor-pointer"
        >
          <FaUserCircle size={24} />
          <span>{user}</span>
        </div>
      ))}
    </div>
  );
}