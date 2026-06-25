import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />

      {/* spacing because navbar is fixed */}
      <div className="pt-20">
        <Outlet />
      </div>
    </div>
  );
}