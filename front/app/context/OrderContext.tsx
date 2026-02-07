"use client";

import React, { createContext, useContext, useState } from 'react';
import { INITIAL_TABLES, Table, Product, OrderItem, Modifier } from '../data/mock';

interface OrderContextType {
    tables: Table[];
    getTable: (id: string) => Table | undefined;
    addItemToOrder: (tableId: string, product: Product, quantity: number, modifiers?: Modifier[]) => void;
    removeItemFromOrder: (tableId: string, orderItemId: string) => void;
    sendOrderToKitchen: (tableId: string) => void;
    requestBill: (tableId: string) => void;
    adminClearTable: (tableId: string) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
    const [tables, setTables] = useState<Table[]>(INITIAL_TABLES);

    const getTable = (id: string) => tables.find(t => t.id === id);

    const addItemToOrder = (tableId: string, product: Product, quantity: number, modifiers: Modifier[] = []) => {
        setTables(prev => prev.map(table => {
            if (table.id !== tableId) return table;

            // Create new order item
            const newItem: OrderItem = {
                id: Math.random().toString(36).substr(2, 9),
                productId: product.id,
                name: product.name,
                price: product.price + modifiers.reduce((acc, m) => acc + m.price, 0),
                quantity,
                modifiers,
                sentToKitchen: false,
            };

            const newOrder = [...table.currentOrder, newItem];
            const newTotal = newOrder.reduce((acc, item) => acc + (item.price * item.quantity), 0);

            return {
                ...table,
                status: table.status === 'FREE' ? 'OCCUPIED' : table.status,
                currentOrder: newOrder,
                total: newTotal
            };
        }));
    };

    const removeItemFromOrder = (tableId: string, orderItemId: string) => {
        setTables(prev => prev.map(table => {
            if (table.id !== tableId) return table;

            // Can only remove items not sent to kitchen ideally, but for MVP allow all
            const newOrder = table.currentOrder.filter(item => item.id !== orderItemId);
            const newTotal = newOrder.reduce((acc, item) => acc + (item.price * item.quantity), 0);

            return {
                ...table,
                currentOrder: newOrder,
                total: newTotal,
                status: newOrder.length === 0 ? 'FREE' : table.status // If empty, free table? Maybe not always
            };
        }));
    };

    const sendOrderToKitchen = (tableId: string) => {
        setTables(prev => prev.map(table => {
            if (table.id !== tableId) return table;

            const updatedOrder = table.currentOrder.map(item => ({ ...item, sentToKitchen: true }));

            return {
                ...table,
                currentOrder: updatedOrder,
                status: 'OCCUPIED'
            };
        }));
    };

    const requestBill = (tableId: string) => {
        setTables(prev => prev.map(table => {
            if (table.id !== tableId) return table;
            return { ...table, status: 'PAYMENT_PENDING' };
        }));
    };

    const adminClearTable = (tableId: string) => {
        setTables(prev => prev.map(table => {
            if (table.id !== tableId) return table;
            return {
                ...table,
                status: 'FREE',
                currentOrder: [],
                total: 0
            };
        }));
    };

    return (
        <OrderContext.Provider value={{ tables, getTable, addItemToOrder, removeItemFromOrder, sendOrderToKitchen, requestBill, adminClearTable }}>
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
