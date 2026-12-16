'use client'
import { Dispatch, SetStateAction, useState, useEffect } from 'react';
import { addMonitorApi, editMonitorApi } from '@/lib/api';
import Button from './ui/Button';
import { Monitor } from '../types/monitor';

interface AddMonitorFormProps {
    setAddMonitorForm: Dispatch<SetStateAction<boolean>>;
    onMonitorAdded: () => Promise<void>
    monitor: Monitor | null
    isEditing: boolean
    setIsEditing: Dispatch<SetStateAction<boolean>>;
}


export default function AddMonitorForm({ setAddMonitorForm, onMonitorAdded, monitor, isEditing, setIsEditing }: AddMonitorFormProps) {
    const [name, setName] = useState<string>(isEditing && monitor ? monitor.name : "")
    const [url, setUrl] = useState<string>(isEditing && monitor ? monitor.url : "")
    const [interval_check_time, setIntervalCheckTime] = useState<number | "">(
        isEditing && monitor ? monitor.interval_check_time : ""
    )
    const [isAdding, setIsAdding] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const inputClass = 'w-full px-3 py-2 rounded border border-gray-400 bg-gray-900 text-sm text-white'

    async function addMonitor(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setError(null)
        if (!name || !url || !interval_check_time) {
            setError("Please fill in all fields.")
            return
        }


        try {
            setIsAdding(true)
            const data = await addMonitorApi({ name: name, url: url, interval_check_time: interval_check_time })
            await onMonitorAdded()
            setName("")
            setUrl("")
            setIntervalCheckTime("")
            console.log(data)
            setAddMonitorForm(false)
        }
        catch (error: unknown) {

            if (error instanceof Error) {
                console.error("Parsing failed:", error.message);
                setError(error.message)
            } else {
                console.error("An unexpected error occurred:", error);
                setError("An unexpected error occurred.")
            }
            return null;
        }
        finally {
            setIsAdding(false)
        }

    }

    async function editMonitor(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (!isEditing) return
        if (!monitor) return
        if (!name || !url || !interval_check_time) return
        try {
            setIsAdding(true)
            const data = await editMonitorApi({ monitor_id: monitor.id, name: name, url: url, interval_check_time: interval_check_time })
            await onMonitorAdded()
            setName("")
            setUrl("")
            setIntervalCheckTime("")
            setIsEditing(false)
            setAddMonitorForm(false)
        }
        catch (error: unknown) {
            if (error instanceof Error) {
                console.error("Parsing failed:", error.message);
                setError(error.message)
            } else {
                console.error("An unexpected error occurred:", error);
                setError("An unexpected error occurred.")
            }
            return null;
        }
        finally { setIsAdding(false) }
    }

    return (
        <div className='fixed inset-0 bg-black/60 flex items-center justify-center z-50 text-white'>
            <form onSubmit={isEditing ? editMonitor : addMonitor} className='space-y-4 max-w-lg bg-slate-600 rounded-xl p-6 w-full mx-4'>
                <div className='flex justify-between items-center bg-gray-400 rounded px-4 py-2 w-full'>
                    <h4 className='font-semibold leading-none text-gray-900'>{isEditing ? "EDIT MONITOR" : "ADD MONITOR"}</h4>
                    <button
                        type="button"
                        onClick={() => {
                            setIsEditing(false)
                            setAddMonitorForm(false)
                        }}
                        aria-label="Close modal"
                        className="flex items-center justify-center rounded-md p-1 text-gray-900 hover:bg-gray-500/40 transition"
                    >
                        <svg
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-[160px_1fr] gap-y-4 gap-x-6 items-center'>
                    <label className=''>Monitor Name: </label>
                    <input placeholder="Enter your monitor name..." value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
                    <label className=''>Monitor URL: </label>
                    <input placeholder="Enter your monitor url..." value={url} onChange={(e) => setUrl(e.target.value)} className={inputClass} />
                    <label className=''>Monitor Interval Check Time: </label>
                    <input placeholder="Enter the interval check time..." type='number' min={1} value={interval_check_time} onChange={(e) => setIntervalCheckTime(e.target.value === "" ? "" : Number(e.target.value))} className={inputClass} />
                </div>
                {error && <p className="text-sm text-red-300">{error}</p>}
                <div className='flex justify-end pt-2'>
                    {isEditing ? <Button type='submit' disabled={isAdding} className='p-2.5'>{isAdding ? "Editing..." : "Edit"}</Button> :
                        <Button type='submit' disabled={isAdding} className='p-2.5'>{isAdding ? "Adding..." : "Add Monitor"}</Button>}
                </div>
            </form>
        </div>
    )
}