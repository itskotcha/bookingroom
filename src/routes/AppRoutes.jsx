import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
// Import Components ของคุณตามปกติ...
import Login from "../components/auth/Login";
import RoomList from "../components/user/RoomList";
import MyBookings from "../components/user/MyBookings";
import Profile from "../components/user/Profile"; 
import Dashboard from "../components/admin/Dashboard";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      
      {/* 🟢 User Routes */}
      <Route path="/user" element={<ProtectedRoute allowedRole="user"><RoomList /></ProtectedRoute>} />
      <Route path="/my-bookings" element={<ProtectedRoute allowedRole="user"><MyBookings /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute allowedRole="user"><Profile /></ProtectedRoute>} />

      {/* 🔴 Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute allowedRole="admin"><Dashboard /></ProtectedRoute>} />
    </Routes>
  );
}