'use client'
import { useState, useEffect } from "react"
import AddMonitorForm from "../Components/AddMonitorForm"
import { Monitor } from "../types/monitor"
import PerMonitorCard from "../Components/PerMonitorCard"
import { fetchMonitors } from "@/lib/api"
import Button from "../Components/ui/Button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

export default function Monitors() {
    const router = useRouter()
    const [monitors, setMonitors] = useState<Monitor[]>([])
    const [addMonitorForm, setAddMonitorForm] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [isLoggingOut, setIsLoggingOut] = useState(false)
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

    async function handleLogOut() {
        setIsLoggingOut(true)
        await supabase.auth.signOut()
        router.replace("/login")
        setIsLoggingOut(false)
    }

    useEffect(() => { get_monitors() }, [])

    return (
        <div className="min-h-screen bg-white text-slate-900">
            <div className="flex flex-wrap items-center justify-between bg-[#BDB7B5] p-2 md:p-4">
                <Link href={"/"} className="text-xs font-semibold">WATCHTOWER</Link>

                <div className="flex items-center gap-4">
                    <button className="text-sm cursor-pointer hover:scale-105" onClick={() => {
                        setIsEditing(false);
                        setEditingMonitor(null);
                        setAddMonitorForm(true);
                    }}>
                        Add Monitor
                    </button>
                    <button className="text-sm cursor-pointer hover:scale-105" onClick={handleLogOut}>
                        {isLoggingOut ? "Logging Out..." : "Log Out"}
                    </button>
                </div>
            </div>

            {isLoading ?
                <div className="min-h-[calc(100vh-4.5rem)] flex items-center justify-center p-4">
                    <p className="text-center text-lg">
                        Loading...
                    </p>
                </div> :
                <div className="grid grid-cols-1 gap-6 p-6">
                    <span className="text-center">MONITORS</span>
                    {
                        monitors.length > 0 ?
                            monitors.slice(0, limit).map((monitor) => <div key={monitor.id} className="rounded-lg border border-gray-500 p-4 shadow-sm bg-[#D4D4D4]">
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
                                    <button onClick={() => setLimit((prev) => Math.min(prev + STEP, monitors.length))} className="text-sm cursor-pointer hover:scale-105 underline"> View More</button>
                                )}

                                {limit > INITIAL_LIMIT && (
                                    <button onClick={() => setLimit(INITIAL_LIMIT)} className="text-sm cursor-pointer hover:scale-105 underline"> Show Less</button>
                                )}
                            </div>
                        )
                    }
                </div>
            }
        </div >
    )
}