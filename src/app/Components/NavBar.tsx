'use client'
import Link from "next/link"
import { supabase } from "@/lib/supabase"
import { useEffect, useState } from "react"


export default function NavBar() {
    const [loggedIn, setLoggedIn] = useState<boolean | null>(null)
    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setLoggedIn(Boolean(session))
        })

        return () => subscription.unsubscribe()
    }, [])

    return (
        <div className="flex flex-wrap p-2 md:p-4 justify-between items-center bg-[#BDB7B5] w-full">
            <h4 className="mr-auto text-sm font-semibold">WATCHTOWER</h4>
            {
                loggedIn === null ? null : loggedIn ? <Link href={"/monitors"} className="text-sm cursor-pointer hover:scale-105">Dashboard</Link> :
                    <div className="flex items-center gap-4">
                        <Link href={"/login"} className="text-sm cursor-pointer hover:scale-105">Login</Link>
                        <Link href={"/signup"} className="text-sm cursor-pointer hover:scale-105">Sign Up</Link>
                    </div>
            }
        </div>
    )
}