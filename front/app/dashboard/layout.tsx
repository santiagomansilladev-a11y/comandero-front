"use client";

import { Sidebar } from "../components/layout/Sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-black pl-24 text-white">
            <Sidebar />
            <main className="min-h-screen">
                {children}
            </main>
        </div>
    );
}
