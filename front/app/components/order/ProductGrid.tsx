"use client";

import { PRODUCTS, Product } from "../../data/mock";

interface ProductGridProps {
    categoryId: string;
    onProductClick: (product: Product) => void;
}

export function ProductGrid({ categoryId, onProductClick }: ProductGridProps) {
    const products = PRODUCTS.filter(p => p.categoryId === categoryId);

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
                <button
                    key={product.id}
                    onClick={() => onProductClick(product)}
                    className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex flex-col items-start h-32 justify-between hover:bg-zinc-800 transition-colors active:scale-95"
                >
                    <span className="text-lg font-bold text-left leading-tight line-clamp-2">
                        {product.name}
                    </span>
                    <span className="text-emerald-500 font-bold">
                        {product.price.toFixed(2)}€
                    </span>
                </button>
            ))}
        </div>
    );
}
