import { useEffect, useState } from "react";
import { CartContext } from "./useCart.js";

const STORAGE_KEY = "cart";

function loadCart() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : [];

        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function CartProvider({ children }) {
    const [items, setItems] = useState(loadCart);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch {
            // localStorage no disponible: el carrito sigue funcionando en memoria
        }
    }, [items]);

    function addItem(piece) {
        setItems((prev) =>
            prev.some((item) => item.id === piece.id) ? prev : [...prev, piece]
        );
    }

    function removeItem(id) {
        setItems((prev) => prev.filter((item) => item.id !== id));
    }

    function clearCart() {
        setItems([]);
    }

    function isInCart(id) {
        return items.some((item) => item.id === id);
    }

    const total = items.reduce((sum, item) => sum + item.precio, 0);
    const count = items.length;

    return (
        <CartContext.Provider
            value={{ items, total, count, addItem, removeItem, clearCart, isInCart }}
        >
            {children}
        </CartContext.Provider>
    );
}