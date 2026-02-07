"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [pin, setPin] = useState("");
    const { login } = useAuth();
    const router = useRouter();
    const [error, setError] = useState(false);

    const handleNumClick = (num: string) => {
        if (pin.length < 4) {
            setPin(prev => prev + num);
            setError(false);
        }
    };

    const handleClear = () => {
        setPin(prev => prev.slice(0, -1));
        setError(false);
    };

    const handleLogin = () => {
        const success = login(pin);
        if (success) {
            router.push("/dashboard");
        } else {
            setError(true);
            setPin("");
        }
    };

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-black">
            <div className="w-full max-w-sm flex flex-col items-center gap-8">
                <div className="text-center space-y-2">
                    <h1 className="text-4xl font-bold tracking-tight text-white">Comandero</h1>
                    <p className="text-zinc-400">Introduce tu PIN de camarero</p>
                </div>

                {/* PIN Display */}
                <div className="flex justify-center gap-4 mb-8">
                    {[0, 1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className={`w-4 h-4 rounded-full transition-all duration-300 ${pin.length > i
                                    ? "bg-emerald-500 scale-110"
                                    : "bg-zinc-800"
                                }`}
                        />
                    ))}
                </div>

                {error && (
                    <p className="text-red-500 font-medium animate-pulse">PIN Incorrecto</p>
                )}

                {/* Keypad */}
                <div className="grid grid-cols-3 gap-4 w-full">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                        <button
                            key={num}
                            onClick={() => handleNumClick(num.toString())}
                            className="h-20 w-full bg-zinc-900 rounded-2xl text-2xl font-bold text-white active:bg-zinc-800 transition-colors border border-zinc-800"
                        >
                            {num}
                        </button>
                    ))}
                    <button
                        onClick={handleClear}
                        className="h-20 w-full bg-zinc-900/50 rounded-2xl text-xl font-medium text-red-400 active:bg-zinc-800 transition-colors border border-zinc-800 flex items-center justify-center"
                    >
                        DEL
                    </button>
                    <button
                        onClick={() => handleNumClick("0")}
                        className="h-20 w-full bg-zinc-900 rounded-2xl text-2xl font-bold text-white active:bg-zinc-800 transition-colors border border-zinc-800"
                    >
                        0
                    </button>
                    <button
                        onClick={handleLogin}
                        disabled={pin.length !== 4}
                        className="h-20 w-full bg-emerald-600 disabled:bg-zinc-900/50 disabled:text-zinc-600 rounded-2xl text-xl font-bold text-white active:bg-emerald-700 transition-colors flex items-center justify-center"
                    >
                        ENTRAR
                    </button>
                </div>

                {/* Mock Hint */}
                <p className="tex-xs text-zinc-600 mt-8">
                    Try: 1234 (Daniel), 0000 (Maria)
                </p>
            </div>
        </main>
    );
}
