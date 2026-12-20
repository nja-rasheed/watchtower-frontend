'use client'
import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"
import NavBar from "../Components/NavBar"

export default function SignUp() {
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [message, setMessage] = useState<string>("")
    const [isSigningUp, setIsSigningUp] = useState(false)
    const router = useRouter()
    async function handleSignUp(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsSigningUp(true)
        if (email == "" || password == "") {
            setMessage("Email and password is required!")
            return
        }
        const data = await supabase.auth.signUp({ email, password })
        console.log(data)
        setMessage("Sign Up successful")
        setEmail("")
        setPassword("")
        router.replace("/monitors")
        setIsSigningUp(false)
    }

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <NavBar />
            <div className="flex-1 flex justify-center items-center p-4">
                <div className="flex flex-col gap-4 bg-[#D4D4D4] text-black w-96 p-6 rounded-lg">
                    <h2 className="text-center text-xl font-semibold">SIGN UP</h2>
                    <form onSubmit={handleSignUp} className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                            <label htmlFor="email" className="text-sm">Email</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email..."
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="border border-gray-500 bg-white text-black placeholder:text-gray-500 rounded px-3 py-2 focus:border-[#3BBFBC] focus:outline-none focus:ring-2 focus:ring-[#3BBFBC]/30"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label htmlFor="password" className="text-sm">Password</label>
                            <input
                                id="password"
                                type="password"
                                placeholder="Enter your password..."
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="border border-gray-500 bg-white text-black placeholder:text-gray-500 rounded px-3 py-2 focus:border-[#3BBFBC] focus:outline-none focus:ring-2 focus:ring-[#3BBFBC]/30"
                            />
                        </div>
                        <button
                            type="submit"
                            className="self-center rounded-lg px-6 py-2 bg-[#3BBFBC] text-white cursor-pointer transition-colors hover:bg-[#32AAA7] hover:scale-105"
                        >
                            {isSigningUp ? "Signing Up..." : "Sign Up"}
                        </button>
                    </form>
                    {message && <p className="text-center text-sm">{message}</p>}
                </div>
            </div>
        </div>
    )
}
