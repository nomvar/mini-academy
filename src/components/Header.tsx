import { NavLink, type NavLinkRenderProps } from "react-router-dom"; 
import { useCartStore } from "../store/useCartStore";

function Header() {
    const cart = useCartStore(state => state.cart);

    
    const linkStyles = ({ isActive }: NavLinkRenderProps) => 
        isActive 
            ? "text-white font-bold border-b-2 border-emerald-500 pb-1 transition-all" 
            : "text-slate-400 hover:text-slate-200 transition-all";

    return (
        <header className="px-5 flex bg-slate-950 text-slate-300 items-center py-5 gap-15">
            <h1 className="text-3xl font-bold text-white">Academy</h1>
            
            <nav className="flex gap-6 items-center">
                
                <NavLink to="/" className={linkStyles}>
                    Home
                </NavLink>

                <NavLink to="/cart" className={linkStyles}>
                    <div className="flex items-center gap-2">
                        <span>Cart</span>
                        {cart.length > 0 && (
                            <span className="bg-emerald-500 text-white text-[10px] px-2 py-0.5 rounded-full shadow-lg">
                                {cart.length}
                            </span>
                        )}
                    </div>
                </NavLink>
            </nav>
        </header>
    );
}

export default Header;