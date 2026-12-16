'use client'
import { useParams } from "next/navigation"
import { useState, useEffect, Suspense } from "react"
import { Monitor, Checklog, MonitorStats, Incident } from "@/app/types/monitor";
import { fetchMonitor, fetchMonitorStats, fetchMonitorLogs, fetchMonitorIncidents } from "@/lib/api";
import StatsCard from "@/app/Components/StatsCard";
import CheckLogCard from "@/app/Components/CheckLogCard";
import IncidentCard from "@/app/Components/IncidentCard";
import Link from "next/link";
import Button from "@/app/Components/ui/Button";


function MonitorContent() {
    const params = useParams<{ id: string }>();
    const monitor_id = params.id;
    const [monitor, setMonitor] = useState<Monitor | null>(null);
    const [checklogs, setChecklogs] = useState<Checklog[] | []>([])
    const [stats, setStats] = useState<MonitorStats | null>(null)
    const [incidents, setIncidents] = useState<Incident[] | []>([])
    const [isLoading, setIsLoading] = useState(false)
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
        <div className="min-h-screen bg-slate-800 text-slate-100">
            <div className="bg-gray-500 p-4">
                <Link href="/monitors" className='inline-flex items-center justify-center gap-2 rounded-lg font-medium transition focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed bg-gray-600 hover:bg-gray-800 text-slate-100 border border-gray-300 p-2 text-sm'>Back to Dashboard</Link>
            </div>
            {isLoading ?
                <div className="min-h-[calc(100vh-4.5rem)] flex items-center justify-center p-4">
                    <p className="text-center text-lg">
                        Loading...
                    </p>
                </div> :
                <div className="grid grid-cols-1 gap-6 px-4 pt-2 pb-8">
                    <div className="flex flex-wrap justify-between items-center gap-4 bg-slate-600 rounded-xl p-4">
                        <h4 className="w-full font-semibold">MONITOR DETAILS:</h4>
                        <h4 className="truncate">Name: {monitor?.name}</h4>
                        <h4 className="truncate">URL: {monitor?.url}</h4>
                        <h4 className="truncate">Interval Check Time: {monitor?.interval_check_time}</h4>
                    </div>
                    {stats ? <div className="grid grid-cols-1 gap-6 rounded-lg border border-gray-500 p-4 shadow-sm bg-slate-600"><StatsCard stats={stats} /></div> : <p>No Stats found...</p>}
                    <div className="grid grid-cols-1 gap-6 rounded-lg border border-gray-500 p-4 shadow-sm bg-slate-600">
                        <h4>Checklogs</h4>
                        {
                            checklogs.length > 0 ? checklogs.slice(0, limit).map((checkLog) =>
                                <div key={checkLog.id} className="">
                                    <CheckLogCard checkLog={checkLog} />
                                </div>) : <p>No Checklogs found...</p>
                        }
                        {
                            checklogs.length > INITIAL_LIMIT && (
                                <div className="flex justify-center gap-3">
                                    {limit < checklogs.length && (
                                        <Button
                                            onClick={() => setLimit((prev) => Math.min(prev + STEP, checklogs.length))}
                                        >
                                            View More
                                        </Button>
                                    )}

                                    {limit > INITIAL_LIMIT && (
                                        <Button
                                            onClick={() => setLimit(INITIAL_LIMIT)}
                                        >
                                            Show Less
                                        </Button>
                                    )}
                                </div>
                            )
                        }
                    </div>
                    <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-500 p-4 shadow-sm bg-slate-600">
                        <h4>Incidents</h4>
                        {incidents.length > 0 ? incidents.map((incident, index) => <div key={incident.id}>
                            <IncidentCard index={index} incident={incident} />
                        </div>) : <p>No Incidents found...</p>}
                    </div>
                </div>
            }
        </div>
    )
}

export default function DetailedMoniterPage() {
    return (
        <Suspense fallback={<p>Loading monitor...</p>}>
            <MonitorContent />
        </Suspense>
    )


}