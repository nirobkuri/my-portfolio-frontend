import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white flex">
      <Sidebar />
      <main className="flex-1 lg:ml-56 min-h-screen overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}
