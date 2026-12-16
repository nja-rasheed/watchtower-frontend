'use client'
import { useState, useEffect } from "react";
import { Dispatch, SetStateAction } from 'react';
import { Monitor, Checklog, MonitorStats } from "../types/monitor";
import { getBaseUrl, fetchMonitorStats, deleteMonitorApi, monitorCheck } from "@/lib/api";
import Link from "next/link";
import StatsCard from "./StatsCard";
import CheckLogCard from "./CheckLogCard";
import Button from "./ui/Button";

interface MonitorCardProps {
    monitor: Monitor
    setAddMonitorForm: Dispatch<SetStateAction<boolean>>;
    setIsEditing: Dispatch<SetStateAction<boolean>>;
    monitorReload: () => Promise<void>
    setEditingMonitor: Dispatch<SetStateAction<Monitor | null>>;
}

export default function PerMonitorCard({ monitor, setAddMonitorForm, setIsEditing, monitorReload, setEditingMonitor }: MonitorCardProps) {
    const [checkLog, setChecklog] = useState<Checklog | null>(null)
    const [stats, setStats] = useState<MonitorStats | null>(null)
    const [isChecking, setIsCheking] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)

    async function deleteMonitor(monitor_id: number) {
        const baseUrl = getBaseUrl()
        if (!baseUrl) return;
        try {
            setIsDeleting(true)

            const data = await deleteMonitorApi(monitor_id)
            await monitorReload()
        }
        catch (error: unknown) {

            if (error instanceof Error) {
                console.error("Parsing failed:", error.message);
            } else {
                console.error("An unexpected error occurred:", error);
            }
            return null;
        }
        finally {
            setIsDeleting(false)
        }
    }

    async function monitorCheckNow(monitor_id: number) {
        const baseUrl = getBaseUrl()
        if (!baseUrl) return;
        try {
            setIsCheking(true)
            const data = await monitorCheck(monitor_id)
            await getStats(monitor.id)
            setChecklog(data)
        }
        catch (error: unknown) {

            if (error instanceof Error) {
                console.error("Parsing failed:", error.message);
            } else {
                console.error("An unexpected error occurred:", error);
            }
            return null;
        }
        finally {
            setIsCheking(false)
        }
    }

    async function getStats(monitor_id: number) {
        try {
            const data = await fetchMonitorStats(monitor_id)
            setStats(data)
        }
        catch (error: unknown) {

            if (error instanceof Error) {
                console.error("Parsing failed:", error.message);
            } else {
                console.error("An unexpected error occurred:", error);
            }
            return null;
        }
    }

    useEffect(() => { getStats(monitor.id) }, [monitor.id])

    return (
        <div className="grid grid-cols-1 gap-4">
            <div className="flex flex-wrap justify-between items-center bg-gray-900 rounded-xl p-4">
                <h4 className="w-full font-semibold">MONITOR DETAILS:</h4>
                <h4 className="truncate">Name: {monitor.name}</h4>
                <h4 className="truncate">URL: {monitor.url}</h4>
                <h4 className="truncate">Interval Check Time: {monitor.interval_check_time}</h4>
                <Button onClick={() => {
                    setIsEditing(true)
                    setEditingMonitor(monitor)
                    setAddMonitorForm(true)
                }}>Edit</Button>
            </div>
            <div className="flex flex-wrap justify-between items-center gap-4 bg-gray-900 rounded-xl p-4">
                <h4 className="mr-auto font-semibold">MONITOR ACTIONS</h4>
                <Button onClick={() => deleteMonitor(monitor.id)} disabled={isDeleting}>{isDeleting ? "Deleting..." : "Delete"}</Button>
                <Button onClick={() => monitorCheckNow(monitor.id)} disabled={isChecking}>{isChecking ? "Checking..." : "Check Now"}</Button>
                <Link href={`/monitors/${monitor.id}`} className='inline-flex items-center justify-center gap-2 rounded-xl font-medium transition focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed bg-gray-600 hover:bg-gray-800 text-slate-100 border border-gray-300 px-4 py-2.5 text-sm'>View Details</Link>
            </div>
            {checkLog ? <CheckLogCard checkLog={checkLog} /> : <div className="bg-gray-900 rounded-xl p-4"><h6 className="font-semibold">Checklog: </h6><p>No checklog to show...</p></div>}
            {stats ? <StatsCard stats={stats} /> : <p className="bg-gray-900 rounded-xl p-4">No Stats found...</p>}
        </div>
    )
}