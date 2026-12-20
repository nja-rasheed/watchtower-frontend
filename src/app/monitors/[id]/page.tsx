'use client'
import { useParams } from "next/navigation"
import { useState, useEffect, Suspense } from "react"
import { Monitor, Checklog, MonitorStats, Incident } from "@/app/types/monitor";
import { fetchMonitor, fetchMonitorStats, fetchMonitorLogs, fetchMonitorIncidents } from "@/lib/api";
import StatsCard from "@/app/Components/StatsCard";
import CheckLogCard from "@/app/Components/CheckLogCard";
import IncidentCard from "@/app/Components/IncidentCard";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

function MonitorContent() {
    const params = useParams<{ id: string }>();
    const monitor_id = params.id;
    const router = useRouter()
    const [monitor, setMonitor] = useState<Monitor | null>(null);
    const [checklogs, setChecklogs] = useState<Checklog[] | []>([])
    const [stats, setStats] = useState<MonitorStats | null>(null)
    const [incidents, setIncidents] = useState<Incident[] | []>([])
    const [isLoading, setIsLoading] = useState(false)
    const [isLoggingOut, setIsLoggingOut] = useState(false)
    const INITIAL_LIMIT = 10
    const STEP = 2
    const [limit, setLimit] = useState(INITIAL_LIMIT)

    async function getMonitor() {
        const data = await fetchMonitor(monitor_id)
        setMonitor(data)
    }

    async function getStats() {
        const data = await fetchMonitorStats(monitor_id)
        setStats(data)
    }

    async function getCheckLogs() {
        const data = await fetchMonitorLogs(monitor_id)
        setChecklogs(data)
    }

    async function getIncidents() {
        const data = await fetchMonitorIncidents(monitor_id)
        setIncidents(data)
    }

    async function handleLogOut() {
        setIsLoggingOut(true)
        await supabase.auth.signOut()
        router.replace("/login")
        setIsLoggingOut(false)
    }

    useEffect(() => {
        if (!monitor_id) return;
        setLimit(INITIAL_LIMIT)
        async function getAllData() {
            try {
                setIsLoading(true)
                await Promise.all([
                    getMonitor(),
                    getStats(),
                    getCheckLogs(),
                    getIncidents()
                ]);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
            finally {
                setIsLoading(false)
            }
        }

        getAllData();
    }, [monitor_id]);

    return (
        <div className="min-h-screen bg-white text-slate-900">
            <div className="flex flex-wrap items-center justify-between bg-[#BDB7B5] p-2 md:p-4">
                <Link href="/" className="text-xs font-semibold">WATCHTOWER</Link>
                <div className="flex items-center gap-4">
                    <Link href="/monitors" className="text-sm cursor-pointer hover:scale-105">Back to Dashboard</Link>
                    <button className="text-sm cursor-pointer hover:scale-105" onClick={handleLogOut}>{isLoggingOut ? "Logging Out..." : "Log Out"}</button>
                </div>
            </div>
            {isLoading ?
                <div className="min-h-[calc(100vh-4.5rem)] flex items-center justify-center p-4">
                    <p className="text-center text-lg">
                        Loading...
                    </p>
                </div> :
                <div className="grid grid-cols-1 gap-6 p-6">
                    <span className="text-center">MONITOR DETAILS</span>
                    <div className="flex flex-wrap justify-between items-center gap-4 rounded-lg border border-gray-500 p-4 shadow-sm bg-[#D4D4D4]">
                        <h4 className="truncate"><span className="font-semibold">Name:</span> {monitor?.name}</h4>
                        <h4 className="truncate"><span className="font-semibold">URL:</span> {monitor?.url}</h4>
                        <h4 className="truncate"><span className="font-semibold">Interval Check Time:</span> {monitor?.interval_check_time}</h4>
                    </div>

                    {stats ? (
                        <div className="grid grid-cols-1 gap-6 rounded-lg border border-gray-500 p-4 shadow-sm bg-[#D4D4D4]">
                            <StatsCard stats={stats} />
                        </div>
                    ) : (
                        <p className="text-center text-sm">No Stats found...</p>
                    )}

                    <div className="grid grid-cols-1 gap-6 rounded-lg border border-gray-500 p-4 shadow-sm bg-[#D4D4D4]">
                        <h4 className="font-semibold">CHECKLOGS</h4>
                        {
                            checklogs.length > 0 ? checklogs.slice(0, limit).map((checkLog) =>
                                <div key={checkLog.id}>
                                    <CheckLogCard checkLog={checkLog} />
                                </div>) : <p className="text-sm">No Checklogs found...</p>
                        }
                        {
                            checklogs.length > INITIAL_LIMIT && (
                                <div className="flex justify-center gap-3">
                                    {limit < checklogs.length && (
                                        <button
                                            onClick={() => setLimit((prev) => Math.min(prev + STEP, checklogs.length))}
                                            className="text-sm cursor-pointer hover:scale-105 underline"
                                        >
                                            View More
                                        </button>
                                    )}

                                    {limit > INITIAL_LIMIT && (
                                        <button
                                            onClick={() => setLimit(INITIAL_LIMIT)}
                                            className="text-sm cursor-pointer hover:scale-105 underline"
                                        >
                                            Show Less
                                        </button>
                                    )}
                                </div>
                            )
                        }
                    </div>

                    <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-500 p-4 shadow-sm bg-[#D4D4D4]">
                        <h4 className="font-semibold">INCIDENTS</h4>
                        {incidents.length > 0 ? incidents.map((incident, index) =>
                            <div key={incident.id}>
                                <IncidentCard index={index} incident={incident} />
                            </div>) : <p className="text-sm">No Incidents found...</p>}
                    </div>
                </div>
            }
        </div>
    )
}

export default function DetailedMoniterPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-white text-slate-900 flex items-center justify-center p-4">
                <p className="text-center text-lg">Loading monitor...</p>
            </div>
        }>
            <MonitorContent />
        </Suspense>
    )
}
