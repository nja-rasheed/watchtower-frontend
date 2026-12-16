'use client'
import { useState, useEffect } from "react"
import AddMonitorForm from "../Components/AddMonitorForm"
import { Monitor } from "../types/monitor"
import PerMonitorCard from "../Components/PerMonitorCard"
import { fetchMonitors } from "@/lib/api"
import Button from "../Components/ui/Button"

export default function Monitors() {
    const [monitors, setMonitors] = useState<Monitor[]>([])
    const [addMonitorForm, setAddMonitorForm] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [editingMonitor, setEditingMonitor] = useState<Monitor | null>(null)
    const [limit, setLimit] = useState(4)
    const INITIAL_LIMIT = 4
    const STEP = 2
    async function get_monitors() {
        try {
            setIsLoading(true)
            const data = await fetchMonitors()
            setMonitors(data)
        }
        catch (error: unknown) {

            if (error instanceof Error) {
                console.error("Parsing failed:", error.message);
            } else {
                console.error("An unexpected error occurred:", error);
            }
            return;
        }
        finally {
            setIsLoading(false)
        }
    }

    useEffect(() => { get_monitors() }, [])

    return (
        <div className="min-h-screen bg-slate-800 text-slate-100">
            <div className="flex items-center justify-between bg-gray-500 p-4">
                <h2 className="font-semibold">MONITORS</h2>
                <Button size="md" onClick={() => {
                    setIsEditing(false);
                    setEditingMonitor(null);
                    setAddMonitorForm(true)
                }}>Add Monitor</Button>
            </div>
            {isLoading ?
                <div className="min-h-[calc(100vh-4.5rem)] flex items-center justify-center p-4">
                    <p className="text-center text-lg">
                        Loading...
                    </p>
                </div> :
                <div className="grid grid-cols-1 gap-6 p-6">
                    {
                        monitors.length > 0 ?
                            monitors.slice(0, limit).map((monitor) => <div key={monitor.id} className="rounded-lg border border-gray-500 p-4 shadow-sm bg-slate-600">
                                <PerMonitorCard monitor={monitor} setAddMonitorForm={setAddMonitorForm} setIsEditing={setIsEditing} monitorReload={get_monitors} setEditingMonitor={setEditingMonitor} />
                            </div>) :
                            <p>No Monitors found</p>
                    }
                    {addMonitorForm && <AddMonitorForm setAddMonitorForm={setAddMonitorForm} onMonitorAdded={get_monitors} monitor={editingMonitor} isEditing={isEditing} setIsEditing={setIsEditing} />
                    }
                    {
                        monitors.length > INITIAL_LIMIT && (
                            <div className="flex justify-center gap-3">
                                {limit < monitors.length && (
                                    <Button
                                        onClick={() => setLimit((prev) => Math.min(prev + STEP, monitors.length))}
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
            }
        </div >
    )
}