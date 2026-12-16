'use client'
import Link from "next/link"
import StatsCard from "./Components/StatsCard";
import { Checklog, Incident, MonitorStats } from "./types/monitor";
import CheckLogCard from "./Components/CheckLogCard";
import IncidentCard from "./Components/IncidentCard";

const features = [
  {
    title: "Automated Interval Checks",
    description:
      "Configure custom check intervals (e.g., every 30s or 60s) to catch outages early.",
  },
  {
    title: "Instant Incident Tracking",
    description:
      "Automatically logs downtime start time, ongoing status, and total recovery duration.",
  },
  {
    title: "Uptime & Performance Stats",
    description:
      "View historical availability and response metrics per monitor at a glance.",
  },
];


const stats: MonitorStats[] = [
  {
    monitor_id: 10,
    total_checks: 25,
    uptime_percentage: 78.5,
    avg_response_time_ms: 1296,
    current_status: "UP"
  }
]

const checklogs: Checklog[] = [
  {
    id: 32,
    monitor_id: 10,
    is_up: true,
    status_code: 200,
    response_time_ms: 1437,
    error_type: null,
    checked_at: "2026-12-16T06:15:00.000Z"
  }
]

const incidents: Incident[] = [
  {
    id: 42,
    monitor_id: 10,
    checklog_id: 318,
    incident_time: "2026-12-16T05:30:00.000Z",
    incident_rectified_time: "2026-12-16T05:42:15.000Z",
    incident_total_time: 735,
  }
]

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-800 text-slate-100">
      <div className="flex flex-wrap p-2 md:p-4 justify-between items-center bg-slate-900/80 w-full">
        <h4 className="mr-auto font-semibold">WATCHTOWER</h4>
        <Link href={"/monitors"} className="rounded-lg p-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-all duration-200 ease-in-out hover:scale-110 active:scale-95">Monitors</Link>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col items-center gap-4 pt-[5vh] text-center md:pt-[10vh]">
          <h3 className="text-2xl md:text-4xl font-bold">Welcome to WatchTower</h3>
          <span className="mt-4 text-sm md:text-base">Real-time uptime monitoring for your websites and APIs</span>
          <div className="flex gap-3 items-center">
            <Link href={"/monitors"} className="rounded-lg px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-all duration-200 ease-in-out hover:scale-110 active:scale-95">View Monitors</Link>
          </div>
        </div>
        {/*Live preview div*/}

        <div className="mx-auto w-full max-w-8xl px-4">
          <div className="flex flex-wrap items-center justify-center rounded-xl border border-slate-700 bg-slate-600/60 p-6 space-y-4">
            <span className="w-full text-center text-2xl md:text-4xl font-bold">Preview</span>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <span className="w-full text-center pt-4 font-semibold text-xl md:text-2xl">Stats Card</span>
              {stats.map((stat, index) => (
                <div className="p-4" key={index}>
                  <StatsCard stats={stat} />
                </div>
              ))}
              <span className="w-full text-center pt-4 font-semibold text-xl md:text-2xl">Checklogs Card</span>
              {
                checklogs.map((checklog, index) => (
                  <div className="p-4" key={index}>
                    <CheckLogCard checkLog={checklog} />
                  </div>
                ))
              }
              <span className="w-full text-center pt-4 font-semibold text-xl md:text-2xl">Incidents Card</span>
              {
                incidents.map((incident, index) => (
                  <div className="p-4" key={index}>
                    <IncidentCard incident={incident} index={index} />
                  </div>
                ))
              }

            </div>
          </div>

          <div className="grid gap-4 px-3 pb-24">
            <span className="font-bold text-2xl md:text-4xl text-center">Features</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {features.map((feature, index) =>
                <div className="flex flex-col rounded-lg bg-slate-700 border items-center justify-center text-center border-slate-600 p-4" key={index}>
                  <span className="font-bold">{feature.title}</span>
                  <span>{feature.description}</span>
                </div>)}
            </div>
          </div>
        </div>
      </div>
      <footer className="mt-auto w-full border-t border-slate-700 bg-slate-900/70 px-4 py-4 text-sm text-slate-400 md:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row">
          <span className="font-semibold text-slate-200">WatchTower</span>
          <span>© 2026 WatchTower. Real-time uptime monitoring.</span>
          <div className="flex gap-4">
            <Link href="/" className="hover:text-slate-200 transition-colors">
              Home
            </Link>
            <Link href="/monitors" className="hover:text-slate-200 transition-colors">
              Monitors
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}