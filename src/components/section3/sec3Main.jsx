import { useEffect, useState } from 'react';
import '../../assets/css/section3.css';
import { PiPlusCircleThin } from "react-icons/pi";
import { FaStar } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaPinterest } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import { GrGooglePlus } from "react-icons/gr";


export default function Sec3Main({ addToCart, state }) {
    const [dataItems, setDataItems] = useState([]);
    const [openedItem, setOpenedItem] = useState(null);
    const [qty, setQty] = useState(1);

    useEffect(() => {
        fetch('/clotes.json')
            .then(res => res.json())
            .then(data => setDataItems(data))
            .catch(error => console.error('Error fetching data:', error));
    }, []);

    useEffect(() => {
        localStorage.setItem('data', JSON.stringify(dataItems));
    }, [dataItems]);

    const openItem = (item) => {
        setOpenedItem(item);
        setQty(1);
    };

    const dec = () => setQty(q => Math.max(1, q - 1));
    const inc = () => setQty(q => q + 1);

    return (
        <section className='section3'>
            <div className='sc3-div2'>
                {
                    dataItems
                        .filter(e => state === 'all' || e.categor === state)
                        .map(e => (
                            <div key={e.id} className='divSmall'>
                                <div className='imgDiv'>
                                    <img className='img' src={e.image} alt={e.name} />
                                    <div className="icon" onClick={() => openItem(e)}>
                                        <PiPlusCircleThin />
                                    </div>
                                </div>
                                <p className='price'>${e.price}</p>
                                <p className='describ'>{e.name}</p>
                                <p className='cartP' onClick={() => addToCart(e, 1)}>ADD TO CART</p>
                            </div>
                        ))
                }

                {openedItem && (
                    <div className="modalOverlay" onClick={() => setOpenedItem(null)}>
                        <div className="modalBox" onClick={(e) => e.stopPropagation()}>
                            <div className='imgDiv2'>
                                <img src={openedItem.image} alt={openedItem.name} />
                            </div>
                            <div>
                                <p className='opDivp'>{openedItem.name}</p>
                                <div className='divStar'>
                                    <span><FaStar /></span>
                                    <span><FaStar /></span>
                                    <span><FaStar /></span>
                                    <span><FaStar /></span>
                                    <span><FaStar /></span>
                                </div>
                                <p className='opDivPrice'>${openedItem.price} <span>${openedItem.oldPrice || openedItem.price + 10}</span></p>
                                <p className='opDivlorem'>{openedItem.description || 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.'}</p>
                                <a href="#">View Full Product Details</a>
                                <div className='divBtns'>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                        <button className='plus' onClick={dec}>-</button>
                                        <input 
                                            type="number" 
                                            className='number' 
                                            value={qty} 
                                            onChange={e => setQty(Math.max(1, Number(e.target.value) || 1))} 
                                        />
                                        <button className='minus' onClick={inc}>+</button>
                                    </div>
                                    <button 
                                        className='addCart' 
                                        onClick={() => { 
                                            addToCart(openedItem, qty); 
                                            setOpenedItem(null); 
                                            setQty(1); 
                                        }}
                                    >
                                        Add to cart
                                    </button>
                                    <span className='heart'><FaRegHeart /></span>
                                    <span className='progress'><FaArrowTrendUp /></span>
                                </div>
                                <div>
                                    <p className='opDivlorem'>Share With Friend</p>
                                    <div className='spanDiv'>
                                        <span><FaFacebookF /></span>
                                        <span><FaTwitter /></span>
                                        <span><FaPinterest /></span>
                                        <span><GrGooglePlus /></span>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <span onClick={() => setOpenedItem(null)} style={{ cursor: 'pointer' }}>
                                    <IoCloseSharp />
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}