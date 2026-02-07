"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { useOrder } from "../../../context/OrderContext";
import { Product, Modifier, Category } from "../../../types";
import { api } from "../../../services/api";
import { openTicketAsPdf } from "../../../services/ticket";
import { CategoryList } from "../../../components/order/CategoryList";
import { ProductGrid } from "../../../components/order/ProductGrid";
import { OrderSidebar } from "../../../components/order/OrderSidebar";
import { ModifierModal } from "../../../components/order/ModifierModal";
import { Icon } from "../../../components/ui/Icon";

export default function TablePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const { getTable, addItemToOrder, removeItemFromOrder, sendOrderToKitchen, requestBill, adminClearTable } = useOrder();

    const [categories, setCategories] = useState<Category[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isModifierModalOpen, setIsModifierModalOpen] = useState(false);

    // Initial Data Fetch
    useEffect(() => {
        const loadData = async () => {
            try {
                const [cats, prods] = await Promise.all([
                    api.getCategories(),
                    api.getProducts()
                ]);
                setCategories(cats);
                setProducts(prods);
                if (cats.length > 0) {
                    setSelectedCategory(cats[0].id);
                }
            } catch (error) {
                console.error("Failed to load menu data", error);
            }
        };
        loadData();
    }, []);

    // Safe table retrieval
    const table = getTable(id);

    useEffect(() => {
        // If we have tables loaded (checked via getTable returning undefined if not loaded or not found)
        // We might want to wait for loading state from context if available.
        // For now, if table is undefined, it might be loading or doesn't exist.
        // We'll let the context handle loading state or user sees empty/spinner.
        // But if context finished loading and table is not found, redirect.
        // (Skipping redirect logic for simplicity now to avoid premature redirects during load)
    }, [table, router]);

    if (!table) return <div className="p-8 text-white">Carngando mesa...</div>;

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
            router.push('/dashboard');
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

    const handleDownloadTicket = () => openTicketAsPdf(table);

    const filteredProducts = products.filter(p => p.categoryId === selectedCategory);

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
                        categories={categories}
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                    />
                </div>

                {/* Products */}
                <div className="flex-1 overflow-y-auto p-6 pt-2">
                    <h2 className="text-xl font-bold mb-4 text-zinc-400">
                        {categories.find(c => c.id === selectedCategory)?.name || 'Productos'}
                    </h2>
                    <ProductGrid
                        products={filteredProducts}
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
                onDownloadTicket={handleDownloadTicket}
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
