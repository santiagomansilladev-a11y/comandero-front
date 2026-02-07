"use client";

import { Table } from "../../types";
import { Icon } from "../ui/Icon";

interface OrderSidebarProps {
    table: Table;
    onRemoveItem: (itemId: string) => void;
    onSendOrder: () => void;
    onRequestBill: () => void;
    onClearTable: () => void;
    onDownloadTicket?: () => void;
}

export function OrderSidebar({ table, onRemoveItem, onSendOrder, onRequestBill, onClearTable, onDownloadTicket }: OrderSidebarProps) {
    const currentOrder = table.currentOrder;
    const items = currentOrder?.items || [];
    const total = currentOrder?.total || table.total || 0;

    const unsentItems = items.filter(item => !item.sentToKitchen);

    return (
        <div className="w-96 bg-zinc-900 border-l border-zinc-800 flex flex-col h-screen fixed right-0 top-0 z-40 shadow-2xl">
            {/* Header */}
            <div className="p-6 border-b border-zinc-800">
                <h2 className="text-2xl font-bold text-white mb-1">{table.name}</h2>
                <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${table.status === 'FREE' ? 'bg-zinc-500' : 'bg-emerald-500'}`}></span>
                    <span className="text-sm text-zinc-400">
                        {table.status === 'FREE' ? 'Mesa Libre' :
                            table.status === 'OCCUPIED' ? 'Ocupada' : 'Pagando'}
                    </span>
                </div>
            </div>

            {/* Order List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-zinc-600 opacity-50">
                        <Icon name="utensils" className="w-12 h-12 mb-2" />
                        <p>Mesa vacía</p>
                    </div>
                ) : (
                    items.map((item) => (
                        <div key={item.id} className="flex flex-col bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium text-white">{item.quantity}x {item.name}</span>
                                        {item.sentToKitchen && (
                                            <Icon name="check" className="w-3 h-3 text-emerald-500" />
                                        )}
                                    </div>
                                    {item.selectedModifiers && item.selectedModifiers.length > 0 && (
                                        <div className="text-xs text-zinc-500 mt-1">
                                            {item.selectedModifiers.map(m => m.name).join(", ")}
                                        </div>
                                    )}
                                </div>
                                <span className="font-bold text-zinc-300">
                                    {(Number(item.price) * item.quantity).toFixed(2)}€
                                </span>
                            </div>

                            {!item.sentToKitchen && (
                                <div className="flex justify-end mt-2">
                                    <button
                                        onClick={() => onRemoveItem(item.id)}
                                        className="p-1 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                                    >
                                        <Icon name="trash" className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>

            {/* Footer / Actions */}
            <div className="p-4 bg-zinc-900 border-t border-zinc-800 pb-8">
                <div className="flex justify-between items-center mb-6 px-2">
                    <span className="text-zinc-400">Total</span>
                    <span className="text-3xl font-bold text-white">{Number(total).toFixed(2)}€</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <button
                        onClick={onSendOrder}
                        disabled={unsentItems.length === 0}
                        className="col-span-2 bg-emerald-600 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 active:bg-emerald-700 transition-colors"
                    >
                        <Icon name="send" className="w-5 h-5" />
                        MARCHAR {unsentItems.length > 0 && `(${unsentItems.length})`}
                    </button>

                    <button
                        onClick={onRequestBill}
                        className="bg-zinc-800 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-zinc-700 active:bg-zinc-600 transition-colors"
                    >
                        <Icon name="printer" className="w-5 h-5" />
                        Cuenta
                    </button>

                    <button
                        onClick={onDownloadTicket}
                        disabled={items.length === 0}
                        className="bg-zinc-800 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-zinc-700 active:bg-zinc-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <Icon name="printer" className="w-5 h-5" />
                        Ticket
                    </button>

                    <button
                        onClick={onClearTable}
                        className="bg-zinc-800 text-red-400 font-medium py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-zinc-700 active:bg-zinc-600 transition-colors"
                    >
                        <Icon name="check" className="w-5 h-5" />
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
}
