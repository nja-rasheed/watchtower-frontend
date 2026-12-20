'use client'
import Link from "next/link"
import { supabase } from "@/lib/supabase"
import { useEffect, useState } from "react"

interface NavBarProps {
    children?: React.ReactNode
}

export default function NavBar({ children }: NavBarProps) {
    const [loggedIn, setLoggedIn] = useState(false)
    useEffect(() => {
        const checkSession = async () => {
            const { data: { session } } = await supabase.auth.getSession()
            if (!session) {
                setLoggedIn(false)
                return;
            }
            setLoggedIn(true)
        }
    })

    return (
        <div className="flex flex-wrap items-center justify-between bg-[#BDB7B5] p-2 md:p-4">
            <Link href={"/"} className="text-xs font-semibold text-black">WATCHTOWER</Link>
            {
                loggedIn ? <Link href={"/monitors"} className="text-sm cursor-pointer hover:scale-105">Dashboard</Link> :
                    <div className="flex items-center gap-4">
                        <Link href={"/login"} className="text-sm cursor-pointer hover:scale-105">Login</Link>
                        <Link href={"/signup"} className="text-sm cursor-pointer hover:scale-105">Sign Up</Link>
                    </div>
            }
        </div>
    )
}