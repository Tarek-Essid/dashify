import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatCard({ label, value, change, positive }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <p className="text-sm text-gray-500 font-medium mb-1">{label}</p>
      <p className="text-3xl font-bold text-gray-900 mb-3">{value}</p>
      <div className={`flex items-center gap-1 text-sm font-medium ${positive ? "text-green-600" : "text-red-500"}`}>
        {positive ? <TrendingUp size={15} /> : <TrendingDown size={15} />}
        <span>{change} vs last month</span>
      </div>
    </div>
  );
}