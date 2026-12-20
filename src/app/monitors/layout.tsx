import AuthGuard from "../Components/AuthGuard";

export default function MonitorsLayout({ children }: { children: React.ReactNode }) {
    return <AuthGuard>{children}</AuthGuard>;
}
