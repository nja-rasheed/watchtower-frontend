"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        const checkSession = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.replace("/login");
                return;
            }
            setChecking(false);
        };

        checkSession();

        // Redirect immediately if the user logs out in another tab or their session drops
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (!session) {
                router.replace("/login");
            }
        });

        return () => subscription.unsubscribe();
    }, [router]);

    return (
        <>
            {checking && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
                    Loading...
                </div>
            )}
            <div className={checking ? "invisible" : ""}>{children}</div>
        </>
    )
}
