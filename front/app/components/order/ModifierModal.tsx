"use client";

import { Modifier, Product } from "../../data/mock";

interface ModifierModalProps {
    product: Product;
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (modifiers: Modifier[]) => void;
}

export function ModifierModal({ product, isOpen, onClose, onConfirm }: ModifierModalProps) {
    if (!isOpen || !product.modifiers || product.modifiers.length === 0) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 space-y-6 shadow-2xl">
                <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">Opciones para {product.name}</h3>
                    <p className="text-zinc-400">Selecciona una opción</p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                    {product.modifiers.map((mod) => (
                        <button
                            key={mod.id}
                            onClick={() => onConfirm([mod])}
                            className="w-full text-left bg-zinc-800 hover:bg-zinc-700 p-4 rounded-xl border border-zinc-700 transition-colors flex justify-between items-center"
                        >
                            <span className="font-medium text-white">{mod.name}</span>
                            {mod.price > 0 && (
                                <span className="text-emerald-500">+{mod.price.toFixed(2)}€</span>
                            )}
                        </button>
                    ))}
                </div>

                <button
                    onClick={onClose}
                    className="w-full bg-zinc-950 text-zinc-500 py-4 rounded-xl font-bold hover:text-white transition-colors"
                >
                    Cancelar
                </button>
            </div>
        </div>
    );
}
