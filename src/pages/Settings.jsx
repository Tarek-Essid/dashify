import TopNav from "../components/TopNav";

export default function Settings() {
  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gray-50">
      <TopNav title="Settings" />
      <main className="p-6 max-w-2xl space-y-6">

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h2 className="font-bold text-gray-800">Profile</h2>
          {["Full Name", "Email Address", "Company"].map(label => (
            <div key={label}>
              <label className="text-sm font-medium text-gray-600 block mb-1">{label}</label>
              <input
                type="text"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 transition-all"
                placeholder={`Enter ${label.toLowerCase()}`}
              />
            </div>
          ))}
          <button className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors">
            Save Changes
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-3">
          <h2 className="font-bold text-gray-800">Notifications</h2>
          {["Email notifications", "Order alerts", "Monthly reports"].map(item => (
            <div key={item} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <span className="text-sm text-gray-600">{item}</span>
              <div className="w-10 h-5 bg-brand-600 rounded-full relative cursor-pointer">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow" />
              </div>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}