import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { revenueData } from "../data/dashboardData";

export default function RevenueChart() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-bold text-gray-800">Revenue Overview</h2>
          <p className="text-sm text-gray-400">Monthly revenue vs target</p>
        </div>
        <span className="text-xs bg-brand-50 text-brand-600 font-semibold px-3 py-1 rounded-full">
          2025
        </span>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={revenueData}>
          <defs>
            <linearGradient id="revenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0284c7" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="target" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1} />
              <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
          <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, ""]} contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "13px" }} />
          <Legend />
          <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#0284c7" strokeWidth={2} fill="url(#revenue)" />
          <Area type="monotone" dataKey="target" name="Target" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" fill="url(#target)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}