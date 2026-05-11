import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Dashboard() {
  const location = useLocation();
  const message = location.state?.message;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-sky-50 to-cyan-100 py-10 px-4 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 rounded-[2rem] bg-white/95 p-8 shadow-2xl shadow-slate-200/40 backdrop-blur-xl border border-slate-200">
          {message && (
            <div className="mb-6 flex flex-col gap-3 rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm font-medium">
                <strong className="mr-2">Success:</strong>
                {message}
              </div>
              <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">
                Ready
              </span>
            </div>
          )}

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Dashboard
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
                Your workspace is set up. Monitor growth, manage content, and
                launch new updates with confidence.
              </p>
            </div>
          </div>
        </header>

        <section className="grid gap-6 xl:grid-cols-[1.9fr_1fr]">
          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <Card
                title="Revenue"
                value="$18,420"
                subtitle="Up 12.4% from last week"
                accent="from-indigo-500 to-blue-600"
              />
              <Card
                title="New users"
                value="1,240"
                subtitle="+18% growth"
                accent="from-cyan-500 to-sky-600"
              />
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">
                Sales breakdown
              </h2>
              <div className="mt-6 space-y-4">
                {salesItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-4"
                  >
                    <span className="text-sm text-slate-600">{item.label}</span>
                    <span className="text-sm font-semibold text-slate-900">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}

function Card({ title, value, subtitle, accent }) {
  return (
    <div className="overflow-hidden rounded-[2rem] shadow-sm border border-slate-200 bg-white">
      <div className={`bg-gradient-to-br ${accent} px-6 py-7`}>
        <p className="text-sm font-semibold text-white/80">{title}</p>
        <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
      </div>
      <div className="border-t border-slate-200 px-6 py-5">
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>
    </div>
  );
}

const salesItems = [
  { label: "Direct", value: "48%" },
  { label: "Referral", value: "28%" },
  { label: "Organic", value: "24%" },
];
