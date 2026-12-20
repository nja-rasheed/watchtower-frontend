import { MonitorStats, Checklog, Incident, Monitor } from "@/app/types/monitor";
import { supabase } from "./supabase";

export function getBaseUrl(): string {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!baseUrl) {
        throw new Error("Missing NEXT_PUBLIC_API_URL");
    }
    return baseUrl;
}

export function formatDuration(totalSeconds: number | null | undefined): string {
    if (totalSeconds === null || totalSeconds === undefined || totalSeconds < 0) {
        return '0s';
    }

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);

    const parts: string[] = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    if (seconds > 0 || parts.length === 0) parts.push(`${seconds}s`);

    return parts.join(' ');
}

export async function authFetch(path: string, options: RequestInit = {}) {
    const { data: { session } } = await supabase.auth.getSession();
    const token = session?.access_token;

    return fetch(`${getBaseUrl()}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {}),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
    });
}

export async function fetchMonitors(): Promise<Monitor[]> {
    const response = await authFetch(`/urls`)
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json()
}


export async function fetchMonitor(monitor_id: number | string): Promise<Monitor> {

    const response = await authFetch(`/urls/${monitor_id}`)
    if (!response.ok) {
        throw new Error(`Failed to Get monitor: ${response.status}`);
    }
    return response.json()
}

export async function addMonitorApi(payload: { name: string, url: string, interval_check_time: number }) {
    const trimmedUrl = payload.url.trim();
    const normalizedUrl = /^https?:\/\//i.test(trimmedUrl)
        ? trimmedUrl
        : `https://${trimmedUrl}`;

    let validUrl: string;
    try {
        validUrl = new URL(normalizedUrl).href;
    } catch {
        throw new Error("Invalid URL format");
    }
    const response = await authFetch(`/addurl`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: payload.name,
            url: validUrl,
            interval_check_time: payload.interval_check_time
        })
    })
    if (!response.ok) {
        throw new Error(`Failed to add monitor: ${response.status}`);
    }
    return response.json()
}

export async function editMonitorApi(payload: { monitor_id: number, name: string, url: string, interval_check_time: number }): Promise<Monitor> {
    const trimmedUrl = payload.url.trim();
    const normalizedUrl = /^https?:\/\//i.test(trimmedUrl)
        ? trimmedUrl
        : `https://${trimmedUrl}`;

    let validUrl: string;
    try {
        validUrl = new URL(normalizedUrl).href;
    } catch {
        throw new Error("Invalid URL format");
    }
    const response = await authFetch(`/url/${payload.monitor_id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: payload.name,
            url: validUrl,
            interval_check_time: payload.interval_check_time
        })
    })
    if (!response.ok) {
        throw new Error(`Failed to add monitor: ${response.status}`);
    }
    return response.json()
}

export async function deleteMonitorApi(monitor_id: number | string) {
    const response = await authFetch(`/url/${monitor_id}`, {
        method: 'DELETE'
    })
    if (!response.ok) {
        throw new Error(`Failed to delete monitor: ${response.status}`);
    }
    return response.json()
}

export async function monitorCheck(monitor_id: number | string): Promise<Checklog> {
    const response = await authFetch(`/checkurl/${monitor_id}`, {
        method: 'POST'
    })
    if (!response.ok) {
        throw new Error(`Failed to Check monitor: ${response.status}`);
    }
    return response.json()
}

export async function fetchMonitorStats(monitorId: number | string): Promise<MonitorStats> {
    const response = await authFetch(`/urls/${monitorId}/stats`);
    if (!response.ok) {
        throw new Error(`Failed to fetch stats: ${response.status}`);
    }
    return response.json();
}

export async function fetchMonitorLogs(monitorId: number | string): Promise<Checklog[]> {
    const response = await authFetch(`/urls/${monitorId}/logs`);
    if (!response.ok) {
        throw new Error(`Failed to fetch logs: ${response.status}`);
    }
    return response.json();
}

export async function fetchMonitorIncidents(monitorId: number | string): Promise<Incident[]> {
    const response = await authFetch(`/urls/${monitorId}/incidents`);
    if (!response.ok) {
        throw new Error(`Failed to fetch incidents: ${response.status}`);
    }
    return response.json();
}