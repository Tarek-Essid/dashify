import { LayoutDashboard, ShoppingBag, Settings, BarChart3 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Orders", path: "/orders", icon: ShoppingBag },
  { label: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  const { pathname } = useLocation();

  return (
    <aside className="hidden md:flex flex-col w-60 min-h-screen bg-gray-900 text-white px-4 py-6">
      <div className="flex items-center gap-2 mb-10 px-2">
        <BarChart3 size={22} className="text-brand-500" />
        <span className="text-lg font-bold">Dashify</span>
      </div>

      <nav className="flex flex-col gap-1">
        {links.map(({ label, path, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              pathname === path
                ? "bg-brand-600 text-white"
                : "text-gray-400 hover:bg-gray-800 hover:text-white"
            }`}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto px-2">
        <div className="flex items-center gap-3 bg-gray-800 rounded-xl p-3">
          <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-sm font-bold">
            T
          </div>
          <div>
            <p className="text-sm font-medium">Tarek</p>
            <p className="text-xs text-gray-400">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}