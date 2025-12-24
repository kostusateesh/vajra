import React from "react";
import WorkOrderStats from "./WorkOrderStats";

const DashboardCards: React.FC = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

            <div className="bg-gradient-to-b from-[#0B3C78] to-[#072A55] text-white rounded-2xl p-5 flex flex-col gap-4 w-full h-[210px]"
                style={{ justifyContent: 'center' }}>
                <div className="flex items-start gap-3">
                    <img src="./Frame.png" className="h-[50px] w-[50px]" />
                    <p className="text-sm font-medium text-[#FFFFFF] w-[250px]">
                        Sri siddhartha institute of medical science
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <img src="./distance.png" className="h-[50px] w-[50px]" />
                    <p className="text-sm text-[#FFFFFF]">Vijayanagar</p>
                </div>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm w-full h-[210px]">
                <p className="text-sm font-semibold mb-4">Assets Status</p>

                <div className="flex flex-col flex-row items-center gap-6">
                    <div className="w-24 h-24 rounded-full border-14 border-[#1E3A8A] border-t-[#C26785] border-r-[#56ABF8]" />

                    <div className="space-y-2 text-sm">
                        <p className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-[#1E3A8A]" /> Working Assets
                        </p>
                        <p className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-[#C26785]" /> Not working Assets
                        </p>
                        <p className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-[#56ABF8]" /> Discarded
                        </p>
                    </div>
                </div>
            </div>
            <WorkOrderStats />
            <div className=" h-[100px]">
                <img src="./Group 823.png" className="bg-[#F44771]" style={{ borderRadius: '1rem' }} />
            </div>

        </div>
    );
};

export default DashboardCards;
