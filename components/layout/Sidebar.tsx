import Link from "next/link";

const menuItems = [
  { name: "Dashboard", href: "/" },
  { name: "Leads", href: "/leads" },
  { name: "Students", href: "/students" },
  { name: "Employees", href: "/employees" },
  { name: "Universities", href: "/universities" },
  { name: "Content", href: "/content" },
  { name: "Finance", href: "/finance" },
  { name: "Settings", href: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-[#111827] border-r border-gray-800 p-6">
      <h1 className="text-3xl font-bold text-green-400 mb-10">TVA</h1>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="block rounded-lg px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}