import { useCartStore } from "../store/useCartStore"

function Cart() {
    const cart = useCartStore(state => state.cart)

    const removeFromCart = useCartStore(state => state.removeFromCart);
    const clearCart = useCartStore(state => state.clearCart)

    const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

    const handleCheckout = () => {
        
        alert(`Спасибо за покупку!\nСумма заказа: ${totalPrice} $\nВаш заказ принят в обработку.`);
        
        
        clearCart();
    };

    if (cart.length === 0) {
        return (
            <div className="container mx-auto mt-5 px-4">
                <div className="w-full h-60 flex items-center justify-center border-2 border-dashed border-slate-300 rounded-xl">
                    <p className="text-slate-500 text-2xl font-medium">Пока пусто...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto mt-5 px-4 mb-10">
            <h1 className="text-2xl font-bold mb-5">Ваша корзина</h1>

            <div className="space-y-4">
                {cart.map(c => (
                    <div key={c.id} className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex items-center justify-between gap-4">
                        <div className="flex-1">
                            <h2 className="text-lg font-bold text-slate-900 leading-tight">{c.title}</h2>
                            <p className="text-sm text-slate-500 line-clamp-1">{c.description}</p>
                            <p className="text-emerald-600 font-semibold mt-1">{c.price} $</p>
                        </div>
                        <button
                            onClick={() => removeFromCart(c.id)}
                            className="p-2 hover:bg-red-50 rounded-full transition-colors group"
                        >
                            <span className="group-hover:scale-110 block">❌</span>
                        </button>
                    </div>
                ))}
            </div>

            
            <div className="border p-6 mt-10 bg-slate-50 rounded-xl">
                <div className="text-xl font-bold mb-4">
                    Итого к оплате: <span className="text-emerald-600">{totalPrice} $</span>
                </div>

                <div className="flex gap-4">
                    
                    <button 
                        onClick={handleCheckout}
                        className="bg-emerald-500  hover:bg-emerald-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
                    >
                        КУПИТЬ
                    </button>

                    <button 
                        onClick={() => {
                            if(confirm("Очистить корзину?")) clearCart();
                        }}
                        className="text-slate-500 hover:text-red-500 transition-colors"
                    >
                        ОЧИСТИТЬ ВСЕ
                    </button>
                </div>
            </div>
        </div>
    )
}
export default Cart