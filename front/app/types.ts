
export type Waiter = {
    id: string;
    name: string;
    pin: string;
};

export type Category = {
    id: string;
    name: string;
    icon: string;
    image?: string;
};

export type Modifier = {
    id: string;
    name: string;
    price: number;
};

export type Product = {
    id: string;
    categoryId: string;
    name: string;
    description?: string;
    price: number;
    image?: string;
    modifiers?: Modifier[];
};

export type TableStatus = 'FREE' | 'OCCUPIED' | 'PAYMENT_PENDING';

export type OrderItem = {
    id: string;
    productId: string;
    name: string;
    price: number;
    quantity: number;
    selectedModifiers: {
        id: string;
        modifierId: string;
        name: string;
        price: number;
    }[];
    sentToKitchen: boolean;
};

export type Order = {
    id: string;
    tableId: string;
    waiterId: string;
    status: 'OPEN' | 'CLOSED' | 'CANCELLED' | 'PAID';
    total: number;
    items: OrderItem[];
    createdAt: string;
};

export type Table = {
    id: string;
    name: string;
    status: TableStatus;
    currentOrder?: Order; // Optional, might be fetched separately
    total?: number;
};
