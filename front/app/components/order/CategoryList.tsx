"use client";

import { Category } from "../../types";
import { Icon, IconName } from "../ui/Icon";

interface CategoryListProps {
    categories: Category[];
    selectedCategory: string;
    onSelectCategory: (id: string) => void;
}

export function CategoryList({ categories, selectedCategory, onSelectCategory }: CategoryListProps) {
    return (
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {categories.map((category) => (
                <button
                    key={category.id}
                    onClick={() => onSelectCategory(category.id)}
                    className={`
            flex flex-col items-center justify-center min-w-[100px] h-[100px] rounded-2xl transition-all border
            ${selectedCategory === category.id
                            ? 'bg-emerald-600 border-emerald-500 text-white scale-105 shadow-lg shadow-emerald-900/20'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white'}
          `}
                >
                    <Icon name={category.icon as IconName} className="w-8 h-8 mb-2" />
                    <span className="text-sm font-medium">{category.name}</span>
                </button>
            ))}
        </div>
    );
}
