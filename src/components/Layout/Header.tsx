import React from "react";
import {
  FiArrowLeft,
  FiChevronDown,
  FiGrid,
  FiBell,
} from "react-icons/fi";

const Header: React.FC = () => {
  return (
    <header className="w-full bg-white px-6 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <button className="p-2 rounded-full hover:bg-gray-100 transition">
          <FiArrowLeft size={18} />
        </button>

        <h1 className="text-lg font-semibold text-gray-900">
          Reports
          <span className="text-blue-500 font-medium"> / Bio Medical</span>
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full text-sm">
          <span className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-900 text-white text-xs font-semibold">
            NB
          </span>
          <span className="text-gray-700">Non Bio Medical</span>
        </div>
        <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition">
          Vijayanagar
          <FiChevronDown size={16} />
        </button>
        <button className="p-2 rounded-full hover:bg-gray-100">
          <FiGrid size={18} />
        </button>

        <button className="p-2 rounded-full hover:bg-gray-100 relative">
          <FiBell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-semibold cursor-pointer">
          A
        </div>
      </div>
    </header>
  );
};

export default Header;
