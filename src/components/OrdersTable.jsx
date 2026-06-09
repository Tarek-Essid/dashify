import { orders } from "../data/dashboardData";

const statusStyles = {
  Completed: "bg-green-100 text-green-700",
  Pending:   "bg-amber-100 text-amber-700",
  Failed:    "bg-red-100 text-red-600",
};

export default function OrdersTable({ limit }) {
  const data = limit ? orders.slice(0, limit) : orders;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <h2 className="font-bold text-gray-800">Recent Orders</h2>
        <span className="text-xs text-gray-400">{data.length} orders</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
              <th className="text-left px-5 py-3">Order ID</th>
              <th className="text-left px-5 py-3">Customer</th>
              <th className="text-left px-5 py-3 hidden md:table-cell">Product</th>
              <th className="text-left px-5 py-3">Amount</th>
              <th className="text-left px-5 py-3">Status</th>
              <th className="text-left px-5 py-3 hidden md:table-cell">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {data.map(order => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3.5 font-mono text-gray-500 text-xs">{order.id}</td>
                <td className="px-5 py-3.5 font-medium text-gray-800">{order.customer}</td>
                <td className="px-5 py-3.5 text-gray-500 hidden md:table-cell">{order.product}</td>
                <td className="px-5 py-3.5 font-semibold text-gray-800">{order.amount}</td>
                <td className="px-5 py-3.5">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyles[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-gray-400 hidden md:table-cell">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}