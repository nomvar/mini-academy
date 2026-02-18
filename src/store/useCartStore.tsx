import { create } from "zustand"
import type { Course } from "./useCourseStore"

interface CartStore {
    cart: Course[]
    addingIds: string[]

}

interface CartActions {
    fetchCart: () => Promise<void>
    addToCart: (course: Course) => Promise<void>
    removeFromCart: (id: string) => Promise<void>
    clearCart: () => void
}

export const useCartStore = create<CartStore & CartActions>((set, get) => ({
    cart: [],
    addingIds: [],


    fetchCart: async () => {
        try {
            const res = await fetch("http://localhost:3004/cart")
            const data = await res.json()
            set({ cart: data })
        } catch (error) {
            console.log("Ошибка fetchCart:", error)
        }
    },


    addToCart: async (course) => {
        const { cart, addingIds } = get()


        if (cart.some(item => item.id === course.id)) {
            console.log("Товар уже в корзине")
            return
        }


        if (addingIds.includes(course.id)) {
            console.log("Товар уже добавляется")
            return
        }


        set({ addingIds: [...addingIds, course.id] })

        try {
            const res = await fetch("http://localhost:3004/cart", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(course)
            })

            if (!res.ok) throw new Error("Ошибка при добавлении товара")


            const updatedCartRes = await fetch("http://localhost:3004/cart")
            const updatedCart = await updatedCartRes.json()
            set({ cart: updatedCart })
        } catch (error) {
            console.log("Ошибка addToCart:", error)
        } finally {

            set(state => ({ addingIds: state.addingIds.filter(id => id !== course.id) }))
        }
    },
    removeFromCart: async (id) => {
        try {

            await fetch(`http://localhost:3004/cart/${id}`, { method: "DELETE" });


            set((state) => ({
                cart: state.cart.filter(item => item.id !== id)
            }));
        } catch (error) {
            console.log("Ошибка removeFromCart:", error);
        }
    },
    clearCart: async () => {
        const { cart } = get();
        try {

            await Promise.all(cart.map(item =>
                fetch(`http://localhost:3004/cart/${item.id}`, { method: "DELETE" })
            ));

            set({ cart: [] });
        } catch (error) {
            console.log("Ошибка при очистке корзины:", error);
        }
    }

}))
