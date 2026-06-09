import TopNav from "../components/TopNav";
import OrdersTable from "../components/OrdersTable";

export default function Orders() {
  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gray-50">
      <TopNav title="Orders" />
      <main className="p-6">
        <OrdersTable />
      </main>
    </div>
  );
}