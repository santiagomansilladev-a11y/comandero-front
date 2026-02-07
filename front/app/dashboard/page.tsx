"use client";

import { useOrder } from "../context/OrderContext";
import { useRouter } from "next/navigation";
import { Icon } from "../components/ui/Icon";

export default function DashboardPage() {
    const { tables } = useOrder();
    const router = useRouter();

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'FREE': return 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700';
            case 'OCCUPIED': return 'bg-emerald-900/40 text-emerald-400 border-emerald-800/50 hover:bg-emerald-900/60';
            case 'PAYMENT_PENDING': return 'bg-orange-900/40 text-orange-400 border-orange-800/50 hover:bg-orange-900/60';
            default: return 'bg-zinc-800';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'FREE': return 'Libre';
            case 'OCCUPIED': return 'Ocupada';
            case 'PAYMENT_PENDING': return 'Pagando';
            default: return status;
        }
    };

    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Sala Principal</h1>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                        <span className="w-3 h-3 rounded-full bg-zinc-700 border border-zinc-600"></span> Libre
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                        <span className="w-3 h-3 rounded-full bg-emerald-900/80 border border-emerald-700"></span> Ocupada
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                        <span className="w-3 h-3 rounded-full bg-orange-900/80 border border-orange-700"></span> Pagando
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {tables.map((table) => (
                    <button
                        key={table.id}
                        onClick={() => router.push(`/dashboard/table/${table.id}`)}
                        className={`
                aspect-square rounded-2xl p-4 flex flex-col justify-between items-start transition-all border
                ${getStatusColor(table.status)}
            `}
                    >
                        <div className="w-full flex justify-between items-start">
                            <span className="text-xl font-bold">{table.name}</span>
                            {table.status === 'PAYMENT_PENDING' && <Icon name="printer" className="w-5 h-5 opacity-70" />}
                            {table.status === 'OCCUPIED' && <Icon name="utensils" className="w-5 h-5 opacity-70" />}
                        </div>

                        <div className="w-full">
                            {(table.total || 0) > 0 && (
                                <div className="text-2xl font-bold mb-1">
                                    {(table.total || 0).toFixed(2)}€
                                </div>
                            )}
                            <div className={`text-xs font-medium uppercase tracking-wider py-1 px-2 rounded-lg inline-block
                    ${table.status === 'FREE' ? 'bg-zinc-700/50' : ''}
                    ${table.status === 'OCCUPIED' ? 'bg-emerald-950/50' : ''}
                    ${table.status === 'PAYMENT_PENDING' ? 'bg-orange-950/50' : ''}
                `}>
                                {getStatusLabel(table.status)}
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
