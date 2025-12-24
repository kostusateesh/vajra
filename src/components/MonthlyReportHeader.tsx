import React from "react";
import { FiChevronLeft, FiChevronRight, FiDownload, FiCalendar } from "react-icons/fi";

const MonthlyReportHeader: React.FC = () => {
    return (
        <div className="w-full bg-white rounded-xl px-4 py-3 shadow-sm flex items-center justify-between relative">
            <div className="hidden lg:flex items-center gap-3">
                <img src="../logo.png" alt="Vajra" className="h-6" />
            </div>

            <h2 className="hidden lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:block text-lg font-semibold text-gray-900">
                Monthly Report
            </h2>

            <div className="flex items-center gap-3 justify-between lg:justify-end w-full">
                <div className="flex items-center gap-2 border border-gray-300 rounded-full px-2 sm:px-3 py-1 text-xs sm:text-sm min-w-[120px] sm:min-w-[150px] justify-between">
                    <button><FiChevronLeft size={14} /></button>
                    <span className="flex items-center gap-1 truncate max-w-[80px] sm:max-w-[110px]">
                        June 2025 <FiCalendar size={12} />
                    </span>
                    <button><FiChevronRight size={14} /></button>
                </div>

                <button className="flex items-center gap-1 sm:gap-2 bg-blue-500 text-white text-xs sm:text-sm px-2 sm:px-4 py-2 rounded-full hover:bg-blue-600 transition whitespace-nowrap">
                    <span>Download PDF</span>
                    <FiDownload size={12} className="sm:hidden" />
                    <FiDownload size={14} className="hidden sm:block" />
                </button>
            </div>
        </div>
    );
};

export default MonthlyReportHeader;
