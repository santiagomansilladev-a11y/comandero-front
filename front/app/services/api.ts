
import { Category, Product, Table, Order, TableStatus } from '../types';

const API_URL = 'http://localhost:3001';

export const api = {
    async getCategories(): Promise<Category[]> {
        const res = await fetch(`${API_URL}/categories`);
        if (!res.ok) throw new Error('Failed to fetch categories');
        return res.json();
    },

    async getProducts(categoryId?: string): Promise<Product[]> {
        const url = categoryId
            ? `${API_URL}/products?categoryId=${categoryId}`
            : `${API_URL}/products`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
    },

    async getTables(): Promise<Table[]> {
        const res = await fetch(`${API_URL}/tables`);
        if (!res.ok) throw new Error('Failed to fetch tables');
        return res.json();
    },

    async getTable(id: string): Promise<Table> {
        const res = await fetch(`${API_URL}/tables/${id}`);
        if (!res.ok) throw new Error('Failed to fetch table');
        return res.json();
    },

    async updateTableStatus(id: string, status: TableStatus): Promise<Table> {
        const res = await fetch(`${API_URL}/tables/${id}/status`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
        });
        if (!res.ok) throw new Error('Failed to update table status');
        return res.json();
    },

    async createOrder(tableId: string, waiterId: string): Promise<Order> {
        const res = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ tableId, waiterId }),
        });
        if (!res.ok) throw new Error('Failed to create order');
        return res.json();
    },

    async getOrder(id: string): Promise<Order> {
        const res = await fetch(`${API_URL}/orders/${id}`);
        if (!res.ok) throw new Error('Failed to fetch order');
        return res.json();
    },

    async getOrderByTable(tableId: string): Promise<Order | null> {
        const res = await fetch(`${API_URL}/orders/table/${tableId}`);
        if (res.status === 404) return null; // Handle not found gracefully
        if (!res.ok) throw new Error('Failed to fetch order by table');
        return res.json();
    },

    async addItemToOrder(orderId: string, productId: string, quantity: number, modifierIds: string[] = []): Promise<Order> {
        const res = await fetch(`${API_URL}/orders/${orderId}/items`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId, quantity, modifierIds }),
        });
        if (!res.ok) throw new Error('Failed to add item to order');
        return res.json();
    },

    async updateOrderStatus(id: string, status: string): Promise<Order> {
        const res = await fetch(`${API_URL}/orders/${id}/status`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
        });
        if (!res.ok) throw new Error('Failed to update order status');
        return res.json();
    }
};
