const SummaryCards = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl shadow overflow-hidden">
                <div className="bg-[#DCEEFF] px-4 py-2">
                  <h3 className="font-bold text-sm text-[#000000]">
                        Check outs
                    </h3>
                </div>
                <div className="p-4 space-y-3 text-sm">
                    <div className="flex justify-between">
                        <span className="font-bold text-[#000000]">
                            Checked In
                        </span>
                        <span className="text-gray-900">0</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-bold text-[#000000]">
                            Checked Out
                        </span>
                        <span className="text-gray-900">25</span>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden">
                <div className="bg-[#DCEEFF] px-4 py-2">
                    <h3 className="font-bold text-sm text-[#000000]">
                        Incidents
                    </h3>
                </div>
                <div className="p-4 space-y-3 text-sm">
                    <div className="flex justify-between">
                        <span className="font-bold text-[#000000]">
                            Incidents
                        </span>
                        <span className="text-gray-900">22 Reported</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-bold text-[#000000]">
                            Total Downtime
                        </span>
                        <span className="text-gray-900">12 mins 10 sec</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-bold text-[#000000]">
                            Closed
                        </span>
                        <span className="text-gray-900">19</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-bold text-[#000000]">
                            Open
                        </span>
                        <span className="text-gray-900">3</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-bold text-[#000000]">
                            Budget spent
                        </span>
                        <span className="text-[#00B448]">₹ 3,00,000</span>
                    </div>
                </div>
            </div>
            <div className="bg-white rounded-xl shadow overflow-hidden">
                <div className="bg-[#DCEEFF] px-4 py-2">
                    <h3 className="font-bold text-sm text-[#000000]">
                        Work Order
                    </h3>
                </div>
                <div className="p-4 space-y-3 text-sm">
                    <div className="flex justify-between">
                        <span className="font-bold text-[#000000]">
                            Work order
                        </span>
                        <span className="text-gray-900">17 requested</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-bold text-[#000000]">
                            Closed
                        </span>
                        <span className="text-gray-900">14</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-bold text-[#000000]">
                            Open
                        </span>
                        <span className="text-gray-900">3</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-bold text-[#000000]">
                            Budget spent
                        </span>
                        <span className="text-[#00B448]">₹ 3,00,000</span>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default SummaryCards;
