import '../../assets/css/checkout.css'
import { IoMdArrowDropdown } from "react-icons/io";
import { IoMdArrowDropup } from "react-icons/io";

export default function CheckOut({ cart, user }) {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    return (
        <>
            <div className="checkout">
                <div className='check1'>
                    <div>
                        <p className='checkH1'>Billing Address</p>
                        <p className='checkp2'>Enter your coupon code</p>
                    </div>
                    <div className='firstInput'>
                        <div>
                            <label htmlFor="fname">First Name <span>*</span></label>
                            <input type="text" id='fname' name='fname' autoComplete='given-name' defaultValue={user?.username} required />
                        </div>
                        <div>
                            <label htmlFor="lname">Last Name <span>*</span></label>
                            <input type="text" id='lname' name='lname' autoComplete='family-name' required />
                        </div>
                    </div>
                    <div className='secInputs'>
                        <label htmlFor="company">Company name</label>
                        <input type="text" id='company' name='company' />
                        <label htmlFor="country">Country <span>*</span></label>
                        <select name="country" id="country" required>
                            <option value="us">United States</option>
                            <option value="uk">United Kingdom</option>
                            <option value="de">Germany</option>
                            <option value="fr">France</option>
                            <option value="in">India</option>
                            <option value="au">Australia</option>
                            <option value="br">Brazil</option>
                            <option value="ca">Canada</option>
                        </select>
                        <label htmlFor="address">ADDRESS <span>*</span></label>
                        <input type="text" id='address' name='address' required />
                        <input type="text" name='address2'/>
                        <label htmlFor="postcode">Postcode <span>*</span></label>
                        <input type="text" id='postcode' name='postcode' required />
                        <label htmlFor="city">Town/City <span>*</span></label>
                        <input type="text" id='city' name='city' required />
                        <label htmlFor="province">Province <span>*</span></label>
                        <input type="text" id='province' name='province' required />
                        <label htmlFor="phone">Phone No <span>*</span></label>
                        <input type="tel" id='phone' name='phone' required />
                        <label htmlFor="email">Email address <span>*</span></label>
                        <input type="email" id='email' name='email' autoComplete='email' defaultValue={user?.email} required />
                        <div className="checkboxGroup">
                            <div>
                                <input type="checkbox" id="terms" required />
                                <label htmlFor="terms">Terms and conditions</label>
                            </div>
                            <div>
                                <input type="checkbox" id="create_account" />
                                <label htmlFor="create_account">Create an account</label>
                            </div>
                            <div>
                                <input type="checkbox" id="subscribe" />
                                <label htmlFor="subscribe">Subscribe to our newsletter</label>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='check2'>
                    <p className='checkH1'>Your Order</p>
                    <p className='checkp2'>The Details</p>
                    <br />
                    <br />
                    <div className="order-details">
                        <div className="order-header">
                            <p>Product</p>
                            <p>Total</p>
                        </div>
                        <hr />
                        <br />
                        <div className="order-items">
                            {cart.length > 0 ? (
                                cart.map(item => (
                                    <div key={item.id} className="order-item">
                                        <p>{item.name} x {item.quantity}</p>
                                        <p>${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                ))
                            ) : (
                                <p>Your cart is empty</p>
                            )}
                        </div>
                        <hr />
                        <br />
                        <div className="order-summary">
                            <div className="summary-row">
                                <p>Subtotal</p>
                                <p>${subtotal.toFixed(2)}</p>
                            </div>
                            <br />
                            <hr />
                            <br />
                            <div className="summary-row">
                                <p>Shipping</p>
                                <p>Free</p>
                            </div>
                            <br />
                            <hr />
                            <br />
                            <div className="summary-row total">
                                <p>Total</p>
                                <p>${subtotal.toFixed(2)}</p>
                            </div>
                        </div>
                        <br />
                        <hr />
                        <div className="payment-methods">
                            <ul>
                                <li>paypal</li>
                                <li>cash on delivery</li>
                                <li>credit card</li>
                                <li>direct bank transfer</li>
                            </ul>
                            <p className='lorem'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Est cum autem eveniet saepe fugit, impedit magni.</p>
                        </div>
                        <button className="place-order-btn">place order</button>
                    </div>
                </div>
            </div>
        </>
    )
}



