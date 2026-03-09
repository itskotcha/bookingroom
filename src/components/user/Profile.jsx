import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import UserBottomNav from "../layout/UserBottomNav";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="pb-20">
      <div className="p-6 max-w-md mx-auto mt-10 bg-white rounded-xl shadow-md flex flex-col items-center">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 text-4xl font-bold mb-4">
          {user?.username?.[0]?.toUpperCase()}
        </div>
        <h2 className="text-2xl font-bold text-gray-800">{user?.username}</h2>
        <p className="text-gray-500 mb-6">สถานะ: ผู้ใช้งานทั่วไป</p>
        <button onClick={handleLogout} className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg">
          ออกจากระบบ
        </button>
      </div>
      <UserBottomNav />
    </div>
  );
}