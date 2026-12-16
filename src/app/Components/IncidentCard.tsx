import { Incident } from "../types/monitor";
import { formatDuration } from "@/lib/api";

interface IncidentCardProps {
    index: number;
    incident: Incident;
}

export default function IncidentCard({ index, incident }: IncidentCardProps) {
    const isRectified = Boolean(incident.incident_rectified_time);

    return (
        <div
            className={`grid grid-cols-1 gap-3 bg-gray-900 rounded-xl p-4 ${isRectified ? "sm:grid-cols-4" : "sm:grid-cols-2"
                }`}
        >
            <div className="col-span-full flex items-center justify-between border-b border-gray-800 pb-2">
                <h4 className="font-semibold text-white">Incident No: {index + 1}</h4>
                <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${isRectified
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-red-500/15 text-red-400"
                        }`}
                >
                    {isRectified ? "RECTIFIED" : "ONGOING"}
                </span>
            </div>

            <p className="text-sm text-gray-300">
                <span className="text-gray-400">Incident Time:</span>{" "}
                {new Date(incident.incident_time).toLocaleString("en-US")}
            </p>

            {isRectified && incident.incident_rectified_time && (
                <>
                    <p className="text-sm text-gray-300">
                        <span className="text-gray-400">Rectified Time:</span>{" "}
                        {new Date(incident.incident_rectified_time).toLocaleString("en-US")}
                    </p>
                    <p className="text-sm text-gray-300">
                        <span className="text-gray-400">Total Time:</span>{" "}
                        {formatDuration(incident.incident_total_time)}
                    </p>
                </>
            )}
        </div>
    );
}