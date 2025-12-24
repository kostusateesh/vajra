
import IncidentBarChart from "../../components/Charts/IncidentBarChart";
import IncidentOverview from "../../components/Charts/IncidentOverview";
import WorkOrderBarChart from "../../components/Charts/WorkOrderBarChart";
import MonthlyReportHeader from "../../components/MonthlyReportHeader";
import DashboardCards from "../../components/cards/DashboardCards";
import SummaryCards from "../../components/cards/SummaryCards";
import WorkOrderOverview from "../../components/cards/WorkOrderOverview";

const Dashboard = () => {
    return (
        <div className="space-y-6">
            <MonthlyReportHeader />
            <DashboardCards />
            <SummaryCards />
            <IncidentBarChart />
            <WorkOrderBarChart />
            <IncidentOverview />
            <WorkOrderOverview />
        </div>
    );
};

export default Dashboard;
