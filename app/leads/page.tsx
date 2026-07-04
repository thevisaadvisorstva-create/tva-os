"use client";

import { useState } from "react";
import Link from "next/link";
import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import { leads as initialLeads } from "../../data/leads";

type Lead = {
  id: string;
  name: string;
  phone: string;
  source: string;
  university: string;
  program: string;
  intake: string;
  counselor: string;
  status: string;
};

const statuses = [
  "All Status",
  "New Inquiry",
  "Counseling",
  "Waiting Documents",
  "Applied",
  "Offer Letter",
  "EMGS Processing",
  "Visa Approved",
  "Closed",
];

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const [form, setForm] = useState<Lead>({
    id: "",
    name: "",
    phone: "",
    source: "Facebook",
    university: "",
    program: "",
    intake: "",
    counselor: "",
    status: "New Inquiry",
  });

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch = `${lead.name} ${lead.phone} ${lead.university} ${lead.program} ${lead.counselor} ${lead.status}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All Status" || lead.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  function addLead() {
    if (!form.name || !form.phone || !form.program) return;

    const newLead: Lead = {
      ...form,
      id: form.name.toLowerCase().trim().replaceAll(" ", "-"),
    };

    setLeads([...leads, newLead]);

    setForm({
      id: "",
      name: "",
      phone: "",
      source: "Facebook",
      university: "",
      program: "",
      intake: "",
      counselor: "",
      status: "New Inquiry",
    });

    setOpen(false);
  }

  return (
    <div className="flex min-h-screen bg-[#0B1220]">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <main className="p-10 text-white">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-green-400">Leads</h1>
              <p className="mt-3 text-gray-400">
                Manage all prospective students in one place.
              </p>
            </div>

            <button
              onClick={() => setOpen(true)}
              className="h-12 rounded-xl bg-green-500 px-6 font-semibold text-black transition hover:bg-green-400"
            >
              + Add Lead
            </button>
          </div>

          <div className="mb-5 grid grid-cols-[1fr_220px_150px] gap-4">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student, phone, university, program, counselor..."
              className="h-12 rounded-xl border border-gray-800 bg-[#111827] px-5 text-white outline-none placeholder:text-gray-500 focus:border-green-500"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-12 rounded-xl border border-gray-800 bg-[#111827] px-4 text-gray-300 outline-none focus:border-green-500"
            >
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>

            <div className="flex h-12 items-center justify-center rounded-xl border border-gray-800 bg-[#111827] text-sm text-gray-400">
              {filteredLeads.length} leads
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-800 bg-[#111827]">
            <table className="w-full table-fixed text-left">
              <thead className="border-b border-gray-800 bg-[#161F2F] text-sm uppercase tracking-wide text-gray-400">
                <tr>
                  <th className="w-[24%] p-5">Student</th>
                  <th className="w-[14%] p-5">Phone</th>
                  <th className="w-[14%] p-5">University</th>
                  <th className="w-[14%] p-5">Program</th>
                  <th className="w-[14%] p-5">Counselor</th>
                  <th className="w-[12%] p-5">Status</th>
                  <th className="w-[8%] p-5">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredLeads.length > 0 ? (
                  filteredLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      className="border-b border-gray-800 hover:bg-[#1B2537]"
                    >
                      <td className="p-5 align-middle">
                        <p className="font-semibold text-white">{lead.name}</p>
                        <p className="mt-1 text-sm text-gray-500">
                          {lead.source}
                        </p>
                      </td>

                      <td className="p-5 align-middle text-gray-300">
                        {lead.phone || "-"}
                      </td>

                      <td className="p-5 align-middle text-gray-300">
                        {lead.university || "-"}
                      </td>

                      <td className="p-5 align-middle text-gray-300">
                        {lead.program || "-"}
                      </td>

                      <td className="p-5 align-middle text-gray-300">
                        {lead.counselor || "-"}
                      </td>

                      <td className="p-5 align-middle">
                        <span className="inline-flex whitespace-nowrap rounded-full bg-green-500/10 px-3 py-1 text-sm font-medium text-green-400">
                          {lead.status}
                        </span>
                      </td>

                      <td className="p-5 align-middle">
                        <Link
                          href={`/leads/${lead.id}`}
                          className="text-sm font-medium text-green-400 hover:text-green-300"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="p-10 text-center text-gray-500">
                      No leads found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {open && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
              <div className="w-[560px] rounded-2xl border border-gray-800 bg-[#111827] p-6">
                <h2 className="mb-5 text-2xl font-bold text-white">
                  Add New Lead
                </h2>

                <div className="grid grid-cols-2 gap-4">
                  <Input label="Student Name" value={form.name} onChange={(value) => setForm({ ...form, name: value })} />
                  <Input label="Phone Number" value={form.phone} onChange={(value) => setForm({ ...form, phone: value })} />
                  <Input label="University" value={form.university} onChange={(value) => setForm({ ...form, university: value })} />
                  <Input label="Program" value={form.program} onChange={(value) => setForm({ ...form, program: value })} />
                  <Input label="Intake" value={form.intake} onChange={(value) => setForm({ ...form, intake: value })} />
                  <Input label="Counselor" value={form.counselor} onChange={(value) => setForm({ ...form, counselor: value })} />

                  <select
                    value={form.source}
                    onChange={(e) => setForm({ ...form, source: e.target.value })}
                    className="h-12 rounded-lg border border-gray-700 bg-[#0B1220] px-4 text-white outline-none focus:border-green-500"
                  >
                    <option>Facebook</option>
                    <option>TikTok</option>
                    <option>Instagram</option>
                    <option>Referral</option>
                    <option>Walk-in</option>
                  </select>

                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="h-12 rounded-lg border border-gray-700 bg-[#0B1220] px-4 text-white outline-none focus:border-green-500"
                  >
                    {statuses
                      .filter((status) => status !== "All Status")
                      .map((status) => (
                        <option key={status}>{status}</option>
                      ))}
                  </select>
                </div>

                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => setOpen(false)}
                    className="h-12 flex-1 rounded-lg border border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={addLead}
                    className="h-12 flex-1 rounded-lg bg-green-500 font-semibold text-black hover:bg-green-400"
                  >
                    Save Lead
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <input
      placeholder={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-12 rounded-lg border border-gray-700 bg-[#0B1220] px-4 text-white outline-none placeholder:text-gray-500 focus:border-green-500"
    />
  );
}