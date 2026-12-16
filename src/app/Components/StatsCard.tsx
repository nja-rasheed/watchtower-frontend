import { MonitorStats } from "../types/monitor"

interface StatsCardProps {
    stats: MonitorStats
}

export default function StatsCard({ stats }: StatsCardProps) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-gray-900 rounded-xl p-4">
            <div className="col-span-full flex justify-between items-center">
                <h6 className="font-semibold col-span-full">Stats</h6>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${stats.current_status === "UP" ? "bg-emerald-500/15 text-emerald-400" : stats.current_status === "DOWN" ? "bg-red-500/15 text-red-400" : "bg-slate-500/20 text-slate-300"}`}>{stats.current_status === "UP" ? "UP" : stats.current_status === "DOWN" ? "DOWN" : "UNKNOWN"}</span>
            </div>
            <span>Total Checks: {stats.total_checks}</span>
            <span>Uptime Percentage: {stats.uptime_percentage}</span>
            <span>Average Response Time (in ms): {stats.avg_response_time_ms}</span>
        </div>
    )
}