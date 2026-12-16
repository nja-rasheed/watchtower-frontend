import { Checklog } from "../types/monitor"

interface CheckLogCardProps {
    checkLog: Checklog
}

export default function CheckLogCard({ checkLog }: CheckLogCardProps) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 bg-gray-900 rounded-xl p-4">
            <div className="col-span-full flex justify-between items-center border-b border-gray-500 mb-4">
                <h6 className="font-semibold">Checklog No: {checkLog.id}</h6>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${checkLog.is_up ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400"}`}>{checkLog.is_up ? "UP" : "DOWN"}</span>
            </div>
            <span>Status Code: {checkLog.status_code}</span>
            <span>Response Time (in ms): {checkLog.response_time_ms}</span>
            <span>Error Type: {!checkLog.error_type ? "None" : checkLog.error_type}</span>
            <span>Checked at: {new Date(checkLog.checked_at).toLocaleString()}</span>
        </div>
    )
}