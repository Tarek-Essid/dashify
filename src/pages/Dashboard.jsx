import TopNav from "../components/TopNav";
import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import OrdersTable from "../components/OrdersTable";
import { stats } from "../data/dashboardData";

export default function Dashboard() {
  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gray-50">
      <TopNav title="Dashboard" />
      <main className="p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(stat => <StatCard key={stat.label} {...stat} />)}
        </div>
        <RevenueChart />
        <OrdersTable limit={5} />
      </main>
    </div>
  );
}