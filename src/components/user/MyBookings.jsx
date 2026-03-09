import { useState, useEffect } from "react";
import api from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import UserBottomNav from "../layout/UserBottomNav";

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [tab, setTab] = useState("upcoming"); // upcoming หรือ past

  useEffect(() => {
    const fetchBookings = async () => {
      if (user) {
        const { data } = await api.get(`/bookings/user/${user.id}`);
        setBookings(data);
      }
    };
    fetchBookings();
  }, [user]);

  // แยกรายการจองด้วยเวลาปัจจุบัน
  const now = new Date();
  const upcomingBookings = bookings.filter(b => new Date(`${b.booking_date.split('T')[0]}T${b.end_time}`) > now);
  const pastBookings = bookings.filter(b => new Date(`${b.booking_date.split('T')[0]}T${b.end_time}`) <= now);

  const displayList = tab === "upcoming" ? upcomingBookings : pastBookings;

  return (
    <div className="pb-20 p-4 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">ประวัติการจองของฉัน</h2>
      
      {/* 🗂️ ระบบ Tabs */}
      <div className="flex justify-center mb-6 border-b">
        <button onClick={() => setTab("upcoming")} className={`px-4 py-2 font-semibold ${tab === "upcoming" ? "text-blue-500 border-b-2 border-blue-500" : "text-gray-400"}`}>
          กำลังจะมาถึง
        </button>
        <button onClick={() => setTab("past")} className={`px-4 py-2 font-semibold ${tab === "past" ? "text-gray-800 border-b-2 border-gray-800" : "text-gray-400"}`}>
          ประวัติที่ผ่านมา
        </button>
      </div>

      {/* 📋 รายการจอง */}
      <div className="space-y-4">
        {displayList.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">ไม่มีข้อมูลการจองในหมวดหมู่นี้</p>
        ) : (
          displayList.map(b => (
            <div key={b.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg">{b.roomName}</h3>
              <p className="text-sm text-gray-600">📅 {b.booking_date.split('T')[0]}</p>
              <p className="text-sm text-gray-600">🕒 {b.start_time.substring(0,5)} - {b.end_time.substring(0,5)} น.</p>
              <span className={`mt-2 inline-block px-3 py-1 rounded-full text-xs font-bold ${tab === "upcoming" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>
                {tab === "upcoming" ? "ยืนยันแล้ว" : "เสร็จสิ้น"}
              </span>
            </div>
          ))
        )}
      </div>
      <UserBottomNav />
    </div>
  );
}