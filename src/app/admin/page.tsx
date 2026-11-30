import Link from "next/link";
import { ArrowRight, Database, Inbox, Search } from "lucide-react";
import { AdminHeader } from "./AdminHeader";
import { requireAdmin } from "@/lib/admin-auth";
import { getJobTrackingSummary, nextActions } from "@/lib/job-tracking";
import { formatQuoteTotal } from "@/lib/lead-sales";
import { businessProfileWebsite, leadSources } from "@/lib/acquisition";
import { getAcquisitionReport } from "@/lib/acquisition-report";
import { recordOfflineIntakeAction } from "./actions";
import {
  getIntakeStats,
  intakeStatuses,
  isIntakeStorageConfigured,
  listIntakes,
  type IntakeStatus,
} from "@/lib/intakes";

export const dynamic = "force-dynamic";

const statusStyles: Record<IntakeStatus, string> = {
  new: "bg-emerald-100 text-emerald-800",
  contacted: "bg-sky-100 text-sky-800",
  quoted: "bg-amber-100 text-amber-900",
  won: "bg-violet-100 text-violet-800",
  lost: "bg-rose-100 text-rose-800",
  archived: "bg-slate-200 text-slate-700",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/New_York",
  }).format(new Date(value));
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string; offline?: string }>;
}) {
  await requireAdmin();
  const query = await searchParams;
  const status = intakeStatuses.includes(query.status as IntakeStatus)
    ? (query.status as IntakeStatus)
    : "all";
  const search = (query.q ?? "").slice(0, 100);
  const configured = isIntakeStorageConfigured();
  let intakes: Awaited<ReturnType<typeof listIntakes>> = [];
  let stats = { total: 0, new: 0, contacted: 0, quoted: 0, won: 0 };
  let jobSummary: Awaited<ReturnType<typeof getJobTrackingSummary>> | null = null;
  let acquisition: Awaited<ReturnType<typeof getAcquisitionReport>> | null = null;
  let storageError = "";

  if (configured) {
    try {
      [intakes, stats, jobSummary] = await Promise.all([
        listIntakes({ status, search }),
        getIntakeStats(),
        getJobTrackingSummary(),
      ]);
    } catch (error) {
      console.error("[admin] Could not load intake storage:", error);
      storageError = "The database is configured but could not be reached.";
    }
  }

  const connected = configured && !storageError;
  if (connected) {
    try { acquisition = await getAcquisitionReport(); }
    catch (error) { console.error("[admin] Could not load acquisition report:", error); }
  }
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/New_York" }).format(new Date());
  const inputClass = "h-10 w-full border border-slate-300 bg-white px-3 text-sm";

  return (
    <>
      <AdminHeader />
      <main className="mx-auto max-w-[90rem] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">Pipeline</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-normal sm:text-4xl">Estimate intakes</h1>
            <p className="mt-2 text-sm text-slate-600">Newest requests first. Times shown in New York.</p>
          </div>
          <div className="inline-flex items-center gap-2 border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600">
            <span className={`size-2 ${connected ? "bg-emerald-500" : "bg-amber-500"}`} />
            {connected ? "Database connected" : storageError || "Database setup required"}
          </div>
        </div>

        <section aria-label="Intake summary" className="mt-8 grid grid-cols-2 border border-slate-200 bg-white md:grid-cols-5">
          {[
            ["Total", stats.total],
            ["New", stats.new],
            ["Contacted", stats.contacted],
            ["Quoted", stats.quoted],
            ["Won", stats.won],
          ].map(([label, value]) => (
            <div key={label} className="border-b border-r border-slate-200 p-4 last:border-r-0 md:border-b-0 sm:p-5">
              <div className="text-xs font-medium uppercase text-slate-500">{label}</div>
              <div className="mt-1 text-2xl font-semibold tabular-nums">{value}</div>
            </div>
          ))}
        </section>

        {!connected ? (
          <section className="mt-8 border border-amber-200 bg-amber-50 p-6 sm:p-8">
            <Database className="size-6 text-amber-700" />
            <h2 className="mt-4 text-xl font-semibold">Connect intake storage</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-amber-900/80">
              {storageError || "Add a Neon Postgres integration to the Vercel project and expose DATABASE_URL."} The intake table and indexes are created automatically on the first successful request.
            </p>
          </section>
        ) : (
          <>
            <section aria-label="Lead acquisition" className="mt-5 border border-slate-200 bg-white p-4">
              <h2 className="text-sm font-semibold">Acquisition · leads received in the last 90 days</h2>
              <p className="mt-1 text-sm text-slate-600">Customer-reported source takes precedence over browser attribution. The table shows recorded outcomes for this cohort.</p>
              {acquisition === null ? <p className="mt-3 text-sm">Source report unavailable.</p> : acquisition.sources.length === 0 ? <p className="mt-3 text-sm">No active or closed leads in this period.</p> : (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[40rem] text-left text-sm">
                    <thead className="bg-slate-50 text-slate-600"><tr>
                      {["Source", "Leads", "Qualified", "Quotes recorded", "Booked", "Collected", "Collected less direct costs"].map((label) => <th scope="col" key={label} className="p-2 font-medium">{label}</th>)}
                    </tr></thead>
                    <tbody className="divide-y divide-slate-100">
                      {acquisition.sources.map((row) => <tr key={row.source}>
                        <th scope="row" className="p-2 font-medium">{row.label}</th>
                        <td className="p-2">{row.leads}</td><td className="p-2">{row.qualified}</td>
                        <td className="p-2">{row.quoted}</td><td className="p-2">{row.booked}</td>
                        <td className="p-2">{formatQuoteTotal(Number(row.collected))}</td>
                        <td className="p-2">{row.costed ? `${formatQuoteTotal(Number(row.contribution))} · ${row.costed} costed` : "—"}</td>
                      </tr>)}
                    </tbody>
                  </table>
                </div>
              )}
              {Boolean(acquisition?.pages.length) && (
                <details className="mt-4 border-t border-slate-200 pt-3">
                  <summary className="cursor-pointer text-sm font-medium">Top first pages by inquiry count</summary>
                  <ul className="mt-2 space-y-2 text-sm">
                    {acquisition?.pages.map((row) => <li key={row.landingPage} className="break-words">
                      <span className="font-medium">{row.landingPage}</span>
                      <span className="text-slate-600"> · {row.leads} inquiries · {row.qualified} qualified · {row.booked} booked</span>
                    </li>)}
                  </ul>
                </details>
              )}
              <details className="mt-4 border-t border-slate-200 pt-3">
                <summary className="cursor-pointer text-sm font-medium">Google Business Profile and Search Console</summary>
                <label className="mt-2 block text-sm">Website link for Google Business Profile
                  <input readOnly value={businessProfileWebsite} className={inputClass} />
                </label>
                <p className="mt-2 text-sm text-slate-600">Use this tagged link in the profile’s Website field. For search clicks and impressions, use the last three months in <a className="underline" href="https://search.google.com/search-console/performance/search-analytics" rel="noreferrer" target="_blank">Search Console</a>.</p>
              </details>
            </section>
            <details id="offline-intake" open={query.offline === "invalid" || undefined} className="mt-5 border border-slate-200 bg-white p-4">
              <summary className="cursor-pointer text-sm font-semibold">Log a phone or email inquiry</summary>
              <p className="mt-2 text-sm text-slate-600">Search for the customer first. On an existing lead, record how they heard about us. Logging an inquiry sends no email.</p>
              {query.offline === "invalid" && <p role="alert" className="mt-3 text-sm text-rose-800">Enter a name, a service and at least one valid contact method.</p>}
              <form action={recordOfflineIntakeAction} className="mt-3 grid gap-3 sm:grid-cols-2">
                <input type="hidden" name="id" value={crypto.randomUUID()} />
                <label className="text-sm">Received by<select name="channel" className={inputClass}><option value="phone">Phone</option><option value="email">Email</option></select></label>
                <label className="text-sm">How did they hear about us?<select name="reportedSource" className={inputClass}>
                  <option value="">Unknown</option>{Object.entries(leadSources).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select></label>
                <label className="text-sm">Name<input name="name" required maxLength={110} className={inputClass} /></label>
                <label className="text-sm">Service<input name="service" required maxLength={120} className={inputClass} /></label>
                <label className="text-sm">Phone<input name="phone" type="tel" maxLength={60} className={inputClass} /></label>
                <label className="text-sm">Email<input name="email" type="email" maxLength={254} className={inputClass} /></label>
                <label className="text-sm">Neighborhood / ZIP<input name="location" maxLength={120} className={inputClass} /></label>
                <label className="text-sm">Project details<textarea name="details" maxLength={5000} className="min-h-10 w-full border border-slate-300 p-2" /></label>
                <button className="h-10 justify-self-start bg-slate-950 px-4 text-sm font-semibold text-white">Save inquiry</button>
              </form>
            </details>
            {jobSummary && (jobSummary.totals.tracked > 0 || jobSummary.accounts.length > 0) && (
              <section aria-label="Recorded job results" className="mt-5 border border-slate-200 bg-white p-4">
                <h2 className="text-sm font-semibold">Recorded job results</h2>
                <p className="mt-1 text-sm text-slate-600">
                  {formatQuoteTotal(Number(jobSummary.totals.collected))} collected across {jobSummary.totals.tracked} tracked jobs.
                  {jobSummary.totals.costed > 0 && " " + formatQuoteTotal(Number(jobSummary.totals.contribution)) + " direct cash contribution before overhead across " + jobSummary.totals.costed + " jobs with all costs recorded."}
                </p>
                {jobSummary.accounts.length > 0 && (
                  <div className="mt-3">
                    <h3 className="text-sm font-medium">Repeat accounts</h3>
                    <ul className="mt-1 space-y-1 text-sm">
                      {jobSummary.accounts.map((row) => (
                        <li key={row.account}>
                          <Link href={`/admin?q=${encodeURIComponent(row.account)}`} className="text-emerald-800 underline">{row.account}</Link>
                          {" · " + row.jobs + " won jobs · " + formatQuoteTotal(Number(row.collected)) + " recorded collections"}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}
            <form className="mt-8 flex flex-col gap-3 border border-slate-200 bg-white p-3 sm:flex-row" method="get">
              <label className="relative min-w-0 flex-1">
                <span className="sr-only">Search intakes</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  name="q"
                  defaultValue={search}
                  placeholder="Search customer, account, neighborhood, or service"
                  className="h-11 w-full border border-slate-300 bg-white pl-10 pr-3 text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
                />
              </label>
              <label>
                <span className="sr-only">Filter by status</span>
                <select
                  name="status"
                  defaultValue={status}
                  className="h-11 w-full border border-slate-300 bg-white px-3 text-sm outline-none focus:border-emerald-600 sm:w-40"
                >
                  <option value="all">All statuses</option>
                  {intakeStatuses.map((item) => (
                    <option key={item} value={item}>{item[0].toUpperCase() + item.slice(1)}</option>
                  ))}
                </select>
              </label>
              <button className="h-11 bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-emerald-700">
                Apply
              </button>
            </form>

            <section className="mt-4 overflow-hidden border border-slate-200 bg-white">
              {intakes.length === 0 ? (
                <div className="grid min-h-72 place-items-center px-6 py-12 text-center">
                  <div>
                    <Inbox className="mx-auto size-8 text-slate-400" />
                    <h2 className="mt-4 text-lg font-semibold">No matching intakes</h2>
                    <p className="mt-2 text-sm text-slate-500">New estimate requests will appear here automatically.</p>
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[980px] border-collapse text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-5 py-3 font-medium">Received</th>
                        <th className="px-5 py-3 font-medium">Customer</th>
                        <th className="px-5 py-3 font-medium">Project</th>
                        <th className="px-5 py-3 font-medium">Location</th>
                        <th className="px-5 py-3 font-medium">Status</th>
                        <th className="px-5 py-3 font-medium">Next action</th>
                        <th className="px-5 py-3"><span className="sr-only">Open</span></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {intakes.map((intake) => {
                        const source = intake.reportedSource ?? intake.firstVisit?.source;
                        return (
                        <tr key={intake.id} className="transition hover:bg-slate-50">
                          <td className="whitespace-nowrap px-5 py-4 text-slate-500">{formatDate(intake.createdAt)}</td>
                          <td className="px-5 py-4">
                            <div className="font-semibold text-slate-900">{intake.name}</div>
                            <div className="mt-0.5 text-xs text-slate-500">{intake.email}</div>
                          </td>
                          <td className="max-w-64 px-5 py-4">
                            <div className="truncate">{intake.service}</div>
                            {source && <div className="text-xs text-slate-500">{leadSources[source]}</div>}
                            {intake.account && <div className="text-xs text-slate-500">{intake.account}</div>}
                          </td>
                          <td className="px-5 py-4 text-slate-600">{intake.location}</td>
                          <td className="px-5 py-4">
                            <span className={`inline-flex px-2.5 py-1 text-xs font-semibold capitalize ${statusStyles[intake.status]}`}>{intake.status}</span>
                            {intake.salesOwner && <p className="mt-1 text-xs text-slate-600">{intake.salesOwner}</p>}
                            {intake.salesUpdate && <Link href={`/admin/intakes/${intake.id}#sales`} className="mt-1 block text-xs font-semibold text-emerald-800 underline">{intake.salesUpdate}</Link>}
                          </td>
                          <td className="max-w-64 px-5 py-4">
                            <Link href={`/admin/intakes/${intake.id}#tracking`} className="break-words text-emerald-800 underline">
                              {intake.nextAction || nextActions[intake.status]}
                            </Link>
                            {intake.dueOn && (
                              <time dateTime={intake.dueOn} className={`mt-1 block text-xs ${intake.dueOn < today && !["lost", "archived"].includes(intake.status) ? "font-semibold text-rose-700" : "text-slate-500"}`}>
                                Due {intake.dueOn}
                              </time>
                            )}
                          </td>
                          <td className="px-5 py-4 text-right">
                            <Link href={`/admin/intakes/${intake.id}`} aria-label={`Open intake from ${intake.name}`} className="inline-grid size-9 place-items-center text-slate-500 transition hover:bg-slate-100 hover:text-slate-950">
                              <ArrowRight className="size-4" />
                            </Link>
                          </td>
                        </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </>
  );
}
