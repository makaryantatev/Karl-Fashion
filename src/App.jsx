import Footer from "./containers/footer"
import Header from "./containers/header"
import Main from "./containers/main"
import { useState, useEffect } from "react"
import MenuDiv from "./components/menuDiv"
import { Routes, Route } from "react-router-dom"
import CheckOut from "./components/chechkout"
import Cart from "./components/cart"
import Shop from "./components/shop"
import Resgaistration from "./components/resgaistration"
import Profile from "./components/profile"
function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user])

  const login = (userData) => {
    setUser(userData);
  }

  const logout = () => {
    setUser(null);
  }

  const [menu, setMenu] = useState(false)
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart])

  const addToCart = (item, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(i => i.id === item.id);
      if (existingItem) {
        return prevCart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prevCart, { ...item, quantity }];
    });
  }

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(i => i.id !== id));
  }

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCart(prevCart => prevCart.map(i => i.id === id ? { ...i, quantity } : i));
  }

  const clearCart = () => {
    setCart([]);
  }

  useEffect(() => {
    if (menu) {
      document.body.classList.add("menu-open")
    } else {
      document.body.classList.remove("menu-open")
    }
  }, [menu])


  return (
    <>

          <MenuDiv className={`menuDiv ${menu ? "open" : ""}`} setMenu={setMenu} />

          <div className={`site ${menu ? "move" : ""}`}>
            <Header menu={menu} setMenu={setMenu} cart={cart} user={user} logout={logout} />
            <Routes>
              <Route path="/" element={<Main addToCart={addToCart} />} />
              <Route path="/checkout" element={<CheckOut cart={cart} user={user} />} />
              <Route path="/cart" element={<Cart cart={cart} user={user} removeFromCart={removeFromCart} updateQuantity={updateQuantity} clearCart={clearCart} />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/resgaistration" element={<Resgaistration login={login} />} />
              <Route path="/profile" element={<Profile user={user} logout={logout} />} />
            </Routes>
            <Footer />
          </div>


    </>
  )
}
export default App
