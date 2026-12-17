import { Checklog } from "../types/monitor"

interface CheckLogCardProps {
    checkLog: Checklog
}

export default function CheckLogCard({ checkLog }: CheckLogCardProps) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 bg-[#8A8A8A] rounded-xl p-4 text-white">
            <div className="col-span-full flex justify-between items-center border-b border-gray-500 mb-4">
                <h6 className="font-semibold text-black">Checklog No: {checkLog.id}</h6>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${checkLog.is_up ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400"}`}>{checkLog.is_up ? "UP" : "DOWN"}</span>
            </div>
            <p className="text-sm text-white">
                <span className="text-gray-900">Status Code:</span>{" "}
                {checkLog.status_code}
            </p>
            <p className="text-sm text-white">
                <span className="text-gray-900">Response Time (in ms):</span>{" "}
                {checkLog.response_time_ms}
            </p>
            <p className="text-sm text-white">
                <span className="text-gray-900">Error Type:</span>{" "}
                {checkLog.error_type ? checkLog.error_type : "None"}
            </p>
            <p className="text-sm text-white">
                <span className="text-gray-900">Checked at:</span>{" "}
                {new Date(checkLog.checked_at).toLocaleString()}
            </p>
        </div>
    )
}