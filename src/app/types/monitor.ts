export interface Monitor {
    id: number
    name: string
    url: string
    interval_check_time: number
}

export interface Checklog {
    id: number
    monitor_id: number
    is_up: boolean
    status_code: number
    response_time_ms: number
    error_type: string | null
    checked_at: string
}

export interface MonitorStats {
    monitor_id: number;
    total_checks: number;
    uptime_percentage: number;
    avg_response_time_ms: number;
    current_status: "UP" | "DOWN";
};

export interface Incident {
    id: number
    monitor_id: number
    checklog_id: number
    incident_time: string
    incident_rectified_time: string
    incident_total_time: number
}