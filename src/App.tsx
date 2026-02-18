import { useEffect } from "react"
import { useCartStore } from "./store/useCartStore"
import Home from "./pages/Home"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Cart from "./pages/Cart"

function App() {
  const fetchCart = useCartStore(state => state.fetchCart)

  useEffect(() => {
    fetchCart()
  }, [fetchCart])

  return (
    <>
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Header />
        <div className='flex-1'>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>
        {/* footer */}
      </div>
    </BrowserRouter>
      
    </>
  )
}

export default App
