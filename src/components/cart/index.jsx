import { useState, useEffect } from 'react';
import '../../assets/css/cart.css';
import { Link, useNavigate } from 'react-router-dom';
export default function Cart({ cart, user }) {
    const navigate = useNavigate();
    const [cartt, setCartt] = useState(() => {
        const saved = localStorage.getItem("cart");
        return saved ? JSON.parse(saved) : cart;
    });
    const [shipping, setShipping] = useState()

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartt));
    }, [cartt]);

    useEffect(() => {
        if (cartt.length === 0) {
            localStorage.removeItem("cart");
        } else {
            localStorage.setItem("cart", JSON.stringify(cartt));
        }
    }, [cartt]);

    // const cartCount = cartt.reduce((acc, item) => acc + item.quantity, 0);
    const cartPriceCount = cartt.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const total = cartPriceCount + (shipping || 0);

    const addCart = (id) => {
        setCartt(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        )
    }

    const removeCart = (id) => {
        setCartt(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, item.quantity - 1) }
                    : item
            )
        )
    }

    const clearCart = () => {
        setCartt([]);
    }


    const buy = () => {
        if (cartt.length === 0) {
            alert('Your cart is empty.');
            return;
        }
        if (shipping === undefined) {
            alert('Please select a shipping method.');
            return;
        }

        if (user) {
            navigate('/checkout');
        } else {
            navigate('/resgaistration');
        }
    }
    return (
        <>
            <section className='cartSec'>
                <div className='cartDiv1'>
                    <div>
                        <p>Product</p>
                    </div>
                    <div>
                        <p>Price</p>
                        <p>Quantity</p>
                        <p>Total</p>
                    </div>
                </div>
                <div>
                    {cartt.map((e) => {
                        return (
                            <div key={e.id} className='detailsDiv'>
                                <div>
                                    <img src={e.image} />
                                    <p>{e.name}</p>
                                </div>
                                <div className='prices'>
                                    <p>${e.price}</p>
                                    <div>
                                        <button onClick={() => removeCart(e.id)}>-</button>
                                        <div><p>{e.quantity}</p></div>
                                        <button onClick={() => addCart(e.id)}>+</button>
                                    </div>
                                    <p>${(e.price * e.quantity).toFixed(2)}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
                <div className='buttonsDiv'>
                    <div>
                        <Link to={'/'}><button>Continue shooping</button></Link>
                    </div>
                    <div>
                        <button onClick={clearCart} style={{cursor: cartt.length === 0 ? 'not-allowed' : 'pointer' }}>clear cart</button>
                        <button>Update cart</button>
                    </div>
                </div>
                <div className='payDivs'>
                    <div className='pDiv1'>
                        <div>
                            <p>Cupon code</p>
                            <p>Enter your cupone code</p>
                        </div>
                        <br />
                        <div>
                            <input type="text" placeholder='#56ab15' />
                            <button className='apply'>Apply</button>
                        </div>
                    </div>
                    <div className='pDiv2'>
                        <div>
                            <p>Shipping method</p>
                            <p>Select the one you want</p>
                        </div>
                        <br />
                        <div>
                            <div className='inpDivs'>
                                <div>
                                    <input type="radio" id="nextDay" checked={shipping === 4.99} onChange={() => setShipping(4.99)} />
                                    <label htmlFor="nextDay">Next day delivery</label>
                                </div>
                                <div>
                                    <p>$4.99</p>
                                </div>
                            </div>
                            <div className='inpDivs'>
                                <div>
                                    <input type="radio" id="standart" checked={shipping === 1.99} onChange={() => setShipping(1.99)} />
                                    <label htmlFor="standart">Standard delivery</label>
                                </div>
                                <div>
                                    <p>$1.99</p>
                                </div>
                            </div>
                            <div className='inpDivs'>
                                <div>
                                    <input type="radio" id="personal" checked={shipping === 0} onChange={() => setShipping(0)} />
                                    <label htmlFor="personal">Personal Pickup</label>
                                </div>
                                <div>
                                    <p>Free</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='pDiv3'>
                        <div>
                            <p>Cart total</p>
                            <p>Final info</p>
                        </div>
                        <br />
                        <div className='cartTotal'>
                            <div>
                                <div>
                                    <p>Subtotal</p>
                                </div>
                                <div>
                                    <p>${cartPriceCount.toFixed(1)}</p>
                                </div>
                            </div>
                            <div>
                                <div>
                                    <p>Shipping</p>
                                </div>
                                <div>
                                    <p>${shipping}</p>
                                </div>
                            </div>
                            <div>
                                <div>
                                    <p><b>Total</b></p>
                                </div>
                                <div>
                                    <p><b>${total.toFixed(1)}</b></p>
                                </div>
                            </div>
                        </div>
                        <button onClick={buy}>proceed to checkout</button>
                    </div>
                </div>
            </section>
        </>
    )
}