export default function Topbar() {
  return (
    <header className="h-24 border-b border-gray-800 bg-[#0B1220] flex items-center justify-between px-10">
      <div>
        <h1 className="text-2xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-gray-400 text-sm">
          Welcome back, Aryan
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative rounded-lg border border-gray-700 bg-[#111827] px-4 py-2 text-sm text-gray-300 hover:bg-gray-800">
          🔔 Notifications
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 font-bold text-black">
            A
          </div>

          <div>
            <p className="text-sm font-semibold text-white">
              Aryan
            </p>

            <p className="text-xs text-gray-400">
              Founder
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}