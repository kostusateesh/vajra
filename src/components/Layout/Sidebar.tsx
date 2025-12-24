import React from "react";
import {
  MdDashboard,
  MdDevices,
  MdReportProblem,
  MdMiscellaneousServices,
  MdChat,
  MdPeople,
  MdAssessment,
  MdKeyboardArrowDown,
  MdLogout,
  MdHeadsetMic,
} from "react-icons/md";
import { FiX } from "react-icons/fi";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const menu = [
    { name: "Dashboard", icon: <MdDashboard /> },
    { name: "Assets", icon: <MdDevices />, dropdown: true },
    { name: "Incidents", icon: <MdReportProblem /> },
    { name: "Services", icon: <MdMiscellaneousServices /> },
    { name: "Request", icon: <MdChat /> },
    { name: "Users", icon: <MdPeople />, dropdown: true },
    { name: "Reports", icon: <MdAssessment />, dropdown: true },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
        fixed lg:static z-50
        h-full w-64
        bg-gradient-to-b from-[#0F1C2E] to-[#1C2B3A]
        text-white
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
      `}
      >
        <div className="lg:hidden flex justify-end p-4">
          <button onClick={onClose}>
            <FiX size={22} />
          </button>
        </div>

        <div className="m-10">
          <img src="./c.png" />
        </div>

        <nav className="px-6 space-y-6">
          {menu.map((item, i) => (
            <div
              key={i}
              className="flex justify-between items-center cursor-pointer hover:text-gray-300"
            >
              <div className="flex items-center gap-4">
                {item.icon}
                <span className="text-sm">{item.name}</span>
              </div>
              {item.dropdown && <MdKeyboardArrowDown />}
            </div>
          ))}
        </nav>

        <div className="absolute bottom-6 w-full px-6 space-y-3">
          <button className="w-full flex items-center justify-center gap-2 border border-gray-400 rounded-full py-2 text-sm">
            <MdHeadsetMic /> Contact us
          </button>
          <button className="w-full flex items-center justify-center gap-2 border border-gray-400 rounded-full py-2 text-sm">
            <MdLogout /> Log Out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
