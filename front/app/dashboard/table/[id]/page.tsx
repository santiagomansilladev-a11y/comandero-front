"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { useOrder } from "../../../context/OrderContext";
import { CATEGORIES, Product, Modifier } from "../../../data/mock";
import { CategoryList } from "../../../components/order/CategoryList";
import { ProductGrid } from "../../../components/order/ProductGrid";
import { OrderSidebar } from "../../../components/order/OrderSidebar";
import { ModifierModal } from "../../../components/order/ModifierModal";
import { Icon } from "../../../components/ui/Icon";

export default function TablePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const { getTable, addItemToOrder, removeItemFromOrder, sendOrderToKitchen, requestBill, adminClearTable } = useOrder();

    const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0].id);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isModifierModalOpen, setIsModifierModalOpen] = useState(false);

    // Safe table retrieval
    const table = getTable(id);

    useEffect(() => {
        if (!table) {
            router.push('/dashboard');
        }
    }, [table, router]);

    if (!table) return null;

    const handleProductClick = (product: Product) => {
        if (product.modifiers && product.modifiers.length > 0) {
            setSelectedProduct(product);
            setIsModifierModalOpen(true);
        } else {
            addItemToOrder(table.id, product, 1);
        }
    };

    const handleModifierConfirm = (modifiers: Modifier[]) => {
        if (selectedProduct) {
            addItemToOrder(table.id, selectedProduct, 1, modifiers);
            setIsModifierModalOpen(false);
            setSelectedProduct(null);
        }
    };

    const handleSendOrder = () => {
        if (confirm(`¿Enviar pedido a cocina de ${table.name}?`)) {
            sendOrderToKitchen(table.id);
            router.push('/dashboard'); // Optional: go back to dashboard after sending like standard POS
        }
    };

    const handleRequestBill = () => {
        if (confirm(`¿Imprimir cuenta para ${table.name}?`)) {
            requestBill(table.id);
            router.push('/dashboard');
        }
    };

    const handleClearTable = () => {
        if (confirm(`¿Cerrar mesa ${table.name}? ESTO BORRARÁ EL PEDIDO.`)) {
            adminClearTable(table.id);
            router.push('/dashboard');
        }
    };

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full mr-96 bg-black">
                {/* Header */}
                <div className="p-6 flex items-center gap-4 bg-zinc-900/50 border-b border-zinc-800">
                    <button
                        onClick={() => router.back()}
                        className="bg-zinc-800 hover:bg-zinc-700 p-3 rounded-xl transition-colors"
                    >
                        <Icon name="chevron-left" className="w-6 h-6 text-white" />
                    </button>
                    <h1 className="text-2xl font-bold">Nueva Comanda</h1>
                </div>

                {/* Categories */}
                <div className="p-6 pb-2">
                    <CategoryList
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                    />
                </div>

                {/* Products */}
                <div className="flex-1 overflow-y-auto p-6 pt-2">
                    <h2 className="text-xl font-bold mb-4 text-zinc-400">
                        {CATEGORIES.find(c => c.id === selectedCategory)?.name}
                    </h2>
                    <ProductGrid
                        categoryId={selectedCategory}
                        onProductClick={handleProductClick}
                    />
                </div>
            </div>

            {/* Sidebar (Fixed width) */}
            <OrderSidebar
                table={table}
                onRemoveItem={(itemId) => removeItemFromOrder(table.id, itemId)}
                onSendOrder={handleSendOrder}
                onRequestBill={handleRequestBill}
                onClearTable={handleClearTable}
            />

            {/* Modals */}
            {selectedProduct && (
                <ModifierModal
                    product={selectedProduct}
                    isOpen={isModifierModalOpen}
                    onClose={() => {
                        setIsModifierModalOpen(false);
                        setSelectedProduct(null);
                    }}
                    onConfirm={handleModifierConfirm}
                />
            )}
        </div>
    );
}
