import { MonitorStats } from "../types/monitor"

interface StatsCardProps {
    stats: MonitorStats
}

export default function StatsCard({ stats }: StatsCardProps) {
    const stats_ind = stats.stats
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-[#8A8A8A] rounded-xl p-4 text-white">
            <div className="col-span-full flex justify-between items-center">
                <h6 className="font-semibold col-span-full text-black">Stats</h6>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${stats_ind.current_status === "UP" ? "bg-emerald-500/15 text-emerald-400" : stats_ind.current_status === "DOWN" ? "bg-red-500/15 text-red-400" : "bg-slate-500/20 text-slate-300"}`}>{stats_ind.current_status === "UP" ? "UP" : stats_ind.current_status === "DOWN" ? "DOWN" : "UNKNOWN"}</span>
            </div>
            <p className="text-sm text-white">
                <span className="text-gray-900">Total Checks:</span>{" "}
                {stats_ind.total_checks}
            </p>
            <p className="text-sm text-white">
                <span className="text-gray-900">Uptime Percentage:</span>{" "}
                {stats_ind.uptime_percentage}
            </p>
            <p className="text-sm text-white">
                <span className="text-gray-900">Average Response Time (in ms): </span>{" "}
                {stats_ind.avg_response_time_ms}
            </p>
        </div>
    )
}