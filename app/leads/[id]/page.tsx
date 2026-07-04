import Link from "next/link";
import Sidebar from "../../../components/layout/Sidebar";
import Topbar from "../../../components/layout/Topbar";
import { leads } from "../../../data/leads";

const progressSteps = [
  "New Inquiry",
  "Counseling",
  "Waiting Documents",
  "Applied",
  "Offer Letter",
  "EMGS Processing",
  "Visa Approved",
];

export default function LeadDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const lead = leads.find((item) => item.id === params.id);

  if (!lead) {
    return (
      <div className="min-h-screen bg-[#0B1220] p-10 text-white">
        Lead not found
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#0B1220]">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <main className="p-10 text-white">
          <Link
            href="/leads"
            className="text-sm font-medium text-green-400 hover:text-green-300"
          >
            ← Back to Leads
          </Link>

          <div className="mt-8 grid grid-cols-3 gap-8">
            <section className="col-span-2 rounded-2xl border border-gray-800 bg-[#111827] p-8">
              <h1 className="text-4xl font-bold text-white">{lead.name}</h1>

              <p className="mt-2 text-gray-400">
                Student lead details and application progress.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-5">
                <Info label="Student Name" value={lead.name} />
                <Info label="Phone" value={lead.phone} />
                <Info label="University" value={lead.university} />
                <Info label="Program" value={lead.program} />
                <Info label="Intake" value={lead.intake} />
                <Info label="Counselor" value={lead.counselor} />
                <Info label="Source" value={lead.source} />
                <Info label="Status" value={lead.status} />
              </div>
            </section>

            <section className="rounded-2xl border border-gray-800 bg-[#111827] p-8">
              <h2 className="text-xl font-bold text-white">Progress</h2>

              <div className="mt-6 space-y-4">
                {progressSteps.map((step) => {
                  const active = step === lead.status;

                  return (
                    <div key={step} className="flex items-center gap-4">
                      <div
                        className={`h-3 w-3 rounded-full ${
                          active ? "bg-green-400" : "bg-gray-700"
                        }`}
                      />

                      <p
                        className={
                          active
                            ? "font-semibold text-white"
                            : "text-gray-500"
                        }
                      >
                        {step}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-gray-800 bg-[#0B1220] p-5">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-2 font-semibold text-white">{value || "-"}</p>
    </div>
  );
}