"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Table, Product, Modifier, TableStatus } from '../types';
import { api } from '../services/api';

interface OrderContextType {
    tables: Table[];
    loading: boolean;
    refreshTables: () => Promise<void>;
    getTable: (id: string) => Table | undefined;
    addItemToOrder: (tableId: string, product: Product, quantity: number, modifiers?: Modifier[]) => Promise<void>;
    removeItemFromOrder: (tableId: string, orderItemId: string) => Promise<void>;
    sendOrderToKitchen: (tableId: string) => Promise<void>;
    requestBill: (tableId: string) => Promise<void>;
    adminClearTable: (tableId: string) => Promise<void>;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
    const [tables, setTables] = useState<Table[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchTables = async () => {
        try {
            const data = await api.getTables();
            // We also need to fetch current orders for occupied tables to have complete state
            // Or ensure getTables returns order info (the entity has currentOrder field but backend might not populate it by default)
            // The backend 'findAll' in TablesService does NOT relations load 'order'. 
            // We might need to fetch orders separately or update backend.
            // For now, let's assume we fetch tables. 
            // Update: Backend TablesService findAll just returns tables. 
            // We need to fetch active orders for tables.

            // This is N+1 but for 12 tables it's fine for MVP.
            const tablesWithOrders = await Promise.all(data.map(async (table) => {
                if (table.status === 'OCCUPIED' || table.status === 'PAYMENT_PENDING') {
                    const order = await api.getOrderByTable(table.id);
                    if (order) {
                        return { ...table, currentOrder: order, total: order.total };
                    }
                }
                return { ...table, currentOrder: undefined, total: 0 };
            }));

            setTables(tablesWithOrders);
        } catch (error) {
            console.error("Failed to fetch tables", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTables();
        const interval = setInterval(fetchTables, 5000); // Polling for updates
        return () => clearInterval(interval);
    }, []);

    const getTable = (id: string) => tables.find(t => t.id === id);

    const addItemToOrder = async (tableId: string, product: Product, quantity: number, modifiers: Modifier[] = []) => {
        try {
            const table = getTable(tableId);
            if (!table) return;

            // If table is FREE, we need to create an order first
            let orderId = table.currentOrder?.id;

            if (table.status === 'FREE' || !orderId) {
                // TODO: User ID should be dynamic (from auth context). Hardcoded for now.
                const newOrder = await api.createOrder(tableId, '1');
                orderId = newOrder.id;
            }

            // Add item
            const modifierIds = modifiers.map(m => m.id);
            await api.addItemToOrder(orderId!, product.id, quantity, modifierIds);

            await fetchTables();
        } catch (error) {
            console.error("Failed to add item", error);
        }
    };

    const removeItemFromOrder = async (tableId: string, orderItemId: string) => {
        console.warn("Remove item not implemented in backend yet");
        // TODO: Implement DELETE endpoint in backend
    };

    const sendOrderToKitchen = async (tableId: string) => {
        // In backend, this might just be a status update or specific flag.
        // Current backend 'updateStatus' is for OrderStatus (OPEN, CLOSED...). 
        // Backend OrderItem has 'sentToKitchen' boolean. 
        // We need an endpoint to mark items as sent. 
        // For MVP, we might just ignore or create a dummy endpoint.
        // OR we confirm the order.
        console.log("Sending to kitchen...");
        await fetchTables();
    };

    const requestBill = async (tableId: string) => {
        try {
            await api.updateTableStatus(tableId, 'PAYMENT_PENDING');
            await fetchTables();
        } catch (error) {
            console.error("Failed to request bill", error);
        }
    };

    const adminClearTable = async (tableId: string) => {
        try {
            // Find order and close/pay it? 
            // Or just set table to FREE. 
            // If we set table to FREE, backend should handle order closure if needed, 
            // OR we update order status to PAID/CLOSED.
            const table = getTable(tableId);
            if (table?.currentOrder) {
                await api.updateOrderStatus(table.currentOrder.id, 'CLOSED');
                // The backend updateOrderStatus(CLOSED) also frees the table.
            } else {
                await api.updateTableStatus(tableId, 'FREE');
            }
            await fetchTables();
        } catch (error) {
            console.error("Failed to clear table", error);
        }
    };

    return (
        <OrderContext.Provider value={{ tables, loading, refreshTables: fetchTables, getTable, addItemToOrder, removeItemFromOrder, sendOrderToKitchen, requestBill, adminClearTable }}>
            {children}
        </OrderContext.Provider>
    );
}

export function useOrder() {
    const context = useContext(OrderContext);
    if (context === undefined) {
        throw new Error('useOrder must be used within an OrderProvider');
    }
    return context;
}
