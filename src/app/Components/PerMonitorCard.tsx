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
    const [stats, setStats] = useState<MonitorStats>({ monitor_id: monitor.id, stats: monitor.stats })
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

    useEffect(() => {
        //getStats(monitor.id) 
    }, [monitor.id])

    return (
        <div className="grid grid-cols-1 gap-4">
            {/* Details */}
            <div className="flex flex-wrap justify-between items-center gap-4 bg-[#8A8A8A] rounded-xl p-4">
                <h4 className="w-full font-semibold text-black text-center tracking-wide text-sm">
                    MONITOR DETAILS
                </h4>
                <p className="text-sm text-white min-w-0 max-w-xs truncate">
                    <span className="font-semibold text-gray-900">Name:</span>{" "}
                    {monitor.name}
                </p>
                <p className="text-sm text-white min-w-0 max-w-xs truncate">
                    <span className="font-semibold text-gray-900">Url:</span>{" "}
                    {monitor.url}
                </p>
                <p className="text-sm text-white">
                    <span className="font-semibold text-gray-900">Interval (s):</span>{" "}
                    {monitor.interval_check_time}
                </p>

                <button
                    className="text-sm text-black cursor-pointer bg-[#D4D4D4] rounded-lg px-3 py-1 border border-black transition-colors hover:bg-[#B8B3B2]"
                    onClick={() => {
                        setIsEditing(true);
                        setEditingMonitor(monitor);
                        setAddMonitorForm(true);
                    }}
                >
                    Edit
                </button>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap justify-between items-center gap-3 bg-[#8A8A8A] rounded-xl p-4">
                <h4 className="mr-auto text-black text-sm">MONITOR ACTIONS</h4>
                <button
                    className="text-sm text-black cursor-pointer bg-[#D4D4D4] rounded-lg px-3 py-1 border border-black transition-colors hover:bg-[#B8B3B2] disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => deleteMonitor(monitor.id)}
                    disabled={isDeleting}
                >
                    {isDeleting ? "Deleting..." : "Delete"}
                </button>
                <button
                    className="text-sm text-black cursor-pointer bg-[#D4D4D4] rounded-lg px-3 py-1 border border-black transition-colors hover:bg-[#B8B3B2] disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => monitorCheckNow(monitor.id)}
                    disabled={isChecking}
                >
                    {isChecking ? "Checking..." : "Check Now"}
                </button>
                <Link
                    href={`/monitors/${monitor.id}`}
                    className="text-sm text-black cursor-pointer bg-[#D4D4D4] rounded-lg px-3 py-1 border border-black transition-colors hover:bg-[#B8B3B2]"
                >
                    View Details
                </Link>

            </div >
            {checkLog ? <CheckLogCard checkLog={checkLog} /> : <div className="bg-[#8A8A8A] rounded-xl p-4"><h6 className="font-semibold text-black">Checklog: </h6><p className="text-white">No checklog to show...</p></div>
            }
            {stats ? <StatsCard stats={stats} /> : <p className="bg-[#8A8A8A] rounded-xl p-4 text-white">No Stats found...</p>}
        </div >
    )
}