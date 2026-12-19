'use client'
import Link from "next/link"
import StatsCard from "./Components/StatsCard";
import { Checklog, Incident, MonitorStats } from "./types/monitor";
import CheckLogCard from "./Components/CheckLogCard";
import IncidentCard from "./Components/IncidentCard";
import Image from "next/image";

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
    stats: {
      total_checks: 25,
      uptime_percentage: 78.5,
      avg_response_time_ms: 1296,
      current_status: "UP"
    }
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
    <div className="flex flex-col min-h-screen bg-white text-black">
      <div className="flex flex-wrap p-2 md:p-4 justify-between items-center bg-[#BDB7B5] w-full">
        <h4 className="mr-auto text-sm font-semibold">WATCHTOWER</h4>
        <Link href={"/monitors"} className="text-sm hover:scale-105">Monitors</Link>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col items-center gap-4 pt-[5vh] text-center md:pt-[10vh] bg-[#D4D4D4] mt-4 pb-4">
          <Image src="/Logo.png" alt="Company logo" width={250} height={250} className="object-contain" />
          <span className="text-2xl md:text-4xl font-semibold">Real time Website monitoring made easy.</span>
          <div className="flex gap-3 items-center">
            <Link href={"/monitors"} className="rounded-4xl bg-[#3BBFBC] p-3 text-white transition-all hover:scale-105">View Monitors</Link>
          </div>
        </div>
        {/*Live preview div*/}

        <div className="mx-auto w-full max-w-8xl mt-6">
          <div className="flex flex-wrap items-center justify-center bg-[#D4D4D4] p-6 space-y-4">
            <span className="w-full text-center text-2xl md:text-4xl font-bold">Preview</span>
            <Image src="/Preview (2).png" alt="Preview" width={1000} height={1000} className="object-contain" />
          </div>

          <div className="grid gap-4 px-3 pb-24 bg-[#D4D4D4] mt-6 mb-6 text-white">
            <span className="font-semibold text-2xl md:text-4xl text-center text-black">Features</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {features.map((feature, index) =>
                <div className="flex flex-col rounded-lg bg-[#8A8A8A] border items-center justify-center text-center border-slate-600 p-4" key={index}>
                  <span className="font-bold text-black">{feature.title}</span>
                  <span>{feature.description}</span>
                </div>)}
            </div>
          </div>
        </div>
      </div>
      <footer className="mt-auto w-full border-t border-slate-700 bg-[#3D3D3D] px-4 py-4 text-sm text-slate-400 md:px-6">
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
    </div >
  )
}