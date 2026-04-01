import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";

export default function ChatPage() {
  return (
    <div className="h-screen flex bg-gray-900 text-white">
      <Sidebar />
      <ChatBox />
    </div>
  );
}