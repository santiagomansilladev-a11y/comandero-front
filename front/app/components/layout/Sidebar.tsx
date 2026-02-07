"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import { Icon } from "../ui/Icon";

export function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    const isActive = (path: string) => pathname === path;

    return (
        <aside className="w-24 bg-zinc-900 border-r border-zinc-800 flex flex-col items-center py-6 h-screen fixed left-0 top-0 z-50">
            <div className="mb-8">
                <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                    C
                </div>
            </div>

            <nav className="flex-1 w-full flex flex-col gap-4 px-2">
                <Link
                    href="/dashboard"
                    className={`w-full aspect-square flex flex-col items-center justify-center rounded-xl transition-colors ${isActive('/dashboard')
                            ? 'bg-emerald-500/10 text-emerald-500'
                            : 'text-zinc-500 hover:bg-zinc-800 hover:text-white'
                        }`}
                >
                    <Icon name="grid" className="w-6 h-6 mb-1" />
                    <span className="text-xs font-medium">Mesas</span>
                </Link>

                {/* Placeholder for future features */}
                {/* <div className="w-full aspect-square flex flex-col items-center justify-center rounded-xl text-zinc-700">
            <Icon name="utensils" className="w-6 h-6 mb-1" />
            <span className="text-xs">Menú</span>
        </div> */}
            </nav>

            <div className="flex flex-col gap-4 w-full px-2">
                <div className="flex flex-col items-center">
                    <span className="text-xs text-zinc-500 mb-1">Camarero</span>
                    <span className="text-xs font-bold text-zinc-300 truncate w-full text-center px-1">
                        {user?.name || '...'}
                    </span>
                </div>

                <button
                    onClick={logout}
                    className="w-full aspect-square flex flex-col items-center justify-center rounded-xl text-red-500 hover:bg-red-500/10 transition-colors"
                >
                    <Icon name="log-out" className="w-6 h-6" />
                </button>
            </div>
        </aside>
    );
}
