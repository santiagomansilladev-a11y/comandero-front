"use client";

import { AuthProvider } from "./context/AuthContext";
import { OrderProvider } from "./context/OrderContext";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <OrderProvider>
                {children}
            </OrderProvider>
        </AuthProvider>
    );
}
