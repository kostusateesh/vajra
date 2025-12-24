import React, { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { FiMenu } from "react-icons/fi";
import { Outlet } from "react-router-dom";

const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen flex overflow-hidden bg-gray-100">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col">
        <div className="lg:hidden flex items-center justify-between bg-[#0F1C2E] px-4 py-3 text-white">
          <img src="/c.png" alt="Vajra" className="h-6" />

          <button onClick={() => setSidebarOpen(true)}>
            <FiMenu size={22} />
          </button>
        </div>
        <div className="hidden lg:block">
          <Header />
        </div>
        <main className="flex-1 overflow-y-auto p-4 min-w-0">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default Layout;
