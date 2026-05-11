import MenuDiv from "../menuDiv";
import { useState, useEffect } from "react";
import '../../assets/css/shop.css';
import Sec3Main from "../section3/sec3Main";
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';  // IMPORTANT: միացրեք հիմնական CSS-ը

export default function Shop({ min = 0, max = 1000, onPriceChange }) {
    const [state, setState] = useState('all');
    const [dataItems, setDataItems] = useState([]);
    const [cartt, setCartt] = useState([]);
    const [range, setRange] = useState([min, max]);

    const handleChange = (values) => {
        setRange(values);
        if (onPriceChange) {
            onPriceChange({ min: values[0], max: values[1] });
        }
    };

    useEffect(() => {
        fetch('/clotes.json')
            .then(res => res.json())
            .then(data => setDataItems(data))
            .catch(error => console.error('Error fetching data:', error));
    }, []);

    const uniqueColors = [...new Set(
        dataItems.flatMap(item => item.color)
    )];

    const addToCart = (item, qty = 1) => {
        console.log('Adding to cart:', item, qty);
        setCartt(prev => {
            const existingItem = prev.find(cartItem => cartItem.id === item.id);
            if (existingItem) {
                return prev.map(cartItem =>
                    cartItem.id === item.id
                        ? { ...cartItem, quantity: cartItem.quantity + qty }
                        : cartItem
                );
            } else {
                return [...prev, { ...item, quantity: qty }];
            }
        });
    };

    return (
        <>
            <section className="details">
                <div className="detailDiv1">
                    <div>
                        <p>Catagories</p>
                    </div>
                    <div>
                        <p>Filter by Price</p>
                        <div style={{
                            width: 230,
                            padding: '20px 25px',
                            background: '#ffffff',
                            borderRadius: 12,
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                        }}>
                            <div style={{ marginBottom: 20, fontWeight: 600, color: '#1f2937' }}>
                                Price Range
                            </div>

                            <Slider
                                range
                                min={0}
                                max={1000}
                                defaultValue={[0, 1000]}
                                value={range}
                                onChange={handleChange}
                                trackStyle={[{ backgroundColor: '#ff084e' }]}
                                handleStyle={[
                                    {
                                        backgroundColor: '#ffffff',
                                        border: '2px solid #ff084e',
                                        width: 18,
                                        height: 18,
                                        marginTop: -6,
                                        opacity: 1,
                                        boxShadow: 'none',
                                        zIndex: 3
                                    },
                                    {
                                        backgroundColor: '#ffffff',
                                        border: '2px solid #ff084e',
                                        width: 18,
                                        height: 18,
                                        marginTop: -6,
                                        opacity: 1,
                                        boxShadow: 'none',
                                        zIndex: 3
                                    }
                                ]}
                                railStyle={{ backgroundColor: '#ebebeb', height: 6 }}
                            />
                            <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#333' }}>
                                <span>Min: ${range[0]}</span>
                                <span>Max: ${range[1]}</span>
                            </div>

                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginTop: 20,
                                gap: 15
                            }}>
                                <div style={{
                                    flex: 1,
                                    padding: '8px 12px',
                                    background: '#f8fafc',
                                    borderRadius: 8,
                                    textAlign: 'center'
                                }}>
                                    <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Min</div>
                                    <div style={{ fontSize: 18, fontWeight: 600, color: '#1e293b' }}>${range[0]}</div>
                                </div>
                                <div style={{
                                    flex: 1,
                                    padding: '8px 12px',
                                    background: '#f8fafc',
                                    borderRadius: 8,
                                    textAlign: 'center'
                                }}>
                                    <div style={{ fontSize: 12, color: '#64748b', marginBottom: 4 }}>Max</div>
                                    <div style={{ fontSize: 18, fontWeight: 600, color: '#1e293b' }}>${range[1]}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <p>Filter by Color</p>
                        <div className="colorsDiv">
                            {uniqueColors.map((color, index) => (
                                <div
                                    key={index}
                                    style={{ backgroundColor: color }}
                                    className="colorDiv"
                                ></div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <p>Filter by Size</p>
                        <div>
                            <span>XS</span>
                            <span>S</span>
                            <span>M</span>
                            <span>L</span>
                            <span>XL</span>
                            <span>XXL</span>
                        </div>
                    </div>
                    <div>
                        <p>Recommended</p>
                    </div>
                </div>
                <div className="detailDiv2">
                    <Sec3Main addToCart={addToCart} state={state} />
                </div>
            </section>
        </>
    );
}