import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#0B1220]">

      <Sidebar />

      <div className="flex-1">

        <Topbar />

        <main className="p-8">

          <div className="grid grid-cols-4 gap-6">

            <Card title="New Leads" value="128" />
            <Card title="Applications" value="64" />
            <Card title="Approved" value="32" />
            <Card title="Revenue" value="RM 18K" />

          </div>

          <div className="mt-8 rounded-2xl bg-[#111827] p-8 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">
              Recent Activity
            </h2>

            <div className="space-y-3 text-gray-300">
              <p>✅ Ahmed submitted passport</p>
              <p>🎓 New application for UNIRAZAK</p>
              <p>📄 Offer letter received</p>
              <p>💰 Payment confirmed</p>
            </div>

          </div>

        </main>

      </div>

    </div>
  );
}

function Card({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-800 bg-[#111827] p-6 h-40 flex flex-col justify-between">
      <p className="text-sm text-gray-400">{title}</p>

      <h2 className="text-5xl font-bold text-green-400">
        {value}
      </h2>
    </div>
  );
}