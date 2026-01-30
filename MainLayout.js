import React from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { useSidebar } from "../context/SidebarContext";

const MainLayout = ({ children }) => {
  const { isMobile, isOpen, sidebarWidth } = useSidebar();

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div
        className="flex-1 transition-all duration-300"
        style={{
          marginLeft: isMobile ? 0 : isOpen ? sidebarWidth : 0,
        }}
      >
        {/* Topbar */}
        <Topbar />

        {/* Page Content */}
        <main className="p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
