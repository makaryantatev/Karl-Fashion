import karlImg from '../../assets/images/karl.png';
import { BsHandbag } from "react-icons/bs";
import { HiOutlineBars3 } from "react-icons/hi2";
import { FaPinterest } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { MdHeadsetMic } from "react-icons/md";
import '../../assets/css/headerDiv.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IoMdArrowDropdown } from "react-icons/io";

export default function HeaderDiv({ menu, setMenu, cart }) {
    const [openedDiv, setOpenedDiv] = useState(false);
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <>

            <div className='headerDiv' >
                <div>
                    <div className='hdDiv1'>
                        <div className='div1'>
                            <img src={karlImg} />
                        </div>
                        <div className='div2'>
                            <div><span className='bag' data-count={cartCount}><BsHandbag /></span></div>
                            <div><span className='text'>Your Bag ${cartTotal.toFixed(2)}</span></div>
                            <div><span className='cricleSpan' onClick={() => setMenu(!menu)}><HiOutlineBars3 /></span></div>
                        </div>
                    </div>
                    <div className='hdDiv2'>
                        <div className='secDiv1'>
                            <div className='secdivDiv1'>
                                <div>
                                    <span><FaPinterest /></span>
                                </div>
                                <div>
                                    <span><FaFacebookF /></span>
                                </div>
                                <div>
                                    <span><FaTwitter /></span>
                                </div>
                                <div>
                                    <span><FaLinkedinIn /></span>
                                </div>
                            </div>
                        </div>
                        <div className='secDiv2'>
                            <div className='div'>
                                <div className='secdivDiv2'>
                                    <Link to="/"><p>HOME</p></Link>
                                    <div className={`pages ${openedDiv ? 'open' : ''}`}>
                                        <span className="pagesToggle" onClick={() => setOpenedDiv(!openedDiv)} onMouseOver={() => setOpenedDiv(true)}>
                                            PAGES <span><IoMdArrowDropdown /></span>
                                        </span>
                                        <div className={`pagesDiv ${openedDiv ? 'open' : ''}`}>
                                            <Link to="/"><p>HOME</p></Link>
                                            <Link to="/shop"><p>SHOP</p></Link>
                                            <Link to="#"><p>PRODUCT DETAILS</p></Link>
                                            <Link to="/cart" onClick={() => setOpenedDiv(false)}><p>CART</p></Link>
                                            <Link to="/checkout" onClick={() => setOpenedDiv(false)}><p>CHECKOUT</p></Link>
                                        </div>
                                    </div>
                                    <p>Dresses</p>
                                    <p className='shoese'>Shoes</p>
                                    <p>Contact</p>
                                </div>
                            </div>
                        </div>
                        <div className='secDiv3'>
                            <div>
                                <span><MdHeadsetMic /></span>
                                +34 657 3556 778
                            </div>
                        </div>
                    </div>
                </div>
                <div className='hdDiv3'>
                    <div>
                        <p>Free Shipping & Returns</p>
                        <p>BUY NOW</p>
                    </div>
                    <div>
                        <p>20% Discount for all dresses</p>
                        <p>USE CODE: Colorlib</p>
                    </div>
                    <div>
                        <p>20% Discount for students</p>
                        <p>USE CODE: Colorlib</p>
                    </div>
                </div>
            </div>
        </>
    )
}
