import { VscClose } from "react-icons/vsc";
import { IoIosArrowDown } from "react-icons/io";
import '../../assets/css/menuDiv.css'
import { useState } from "react";



export default function MenuDiv({ setMenu, className, style }) {

    const [openSection, setOpenSection] = useState(null)
    const toggle = (id) => {
        setOpenSection(prev => prev === id ? null : id)
    }

    return (
        <div className={className || "menuDiv"} style={style}>
            <div className="closeMenu">
                <span onClick={() => setMenu(false)}><VscClose /> </span>
            </div>
            <br />
            <br />
            <div className="menuDivs">
                <h1>Categories</h1>

                <div className={`inputDivs ${openSection === 'woman' ? 'open' : ''}`} style={{ borderBottom: openSection === 'woman' ? 0 : '1px solid rgb(200, 200, 200)' }}>
                    <div>
                        <input type="checkbox" id="woman" />
                        <label htmlFor="woman"> Woman wear </label>
                    </div>
                    <span className="arrow" onClick={() => toggle('woman')}><IoIosArrowDown /></span>
                </div>
                <div className={`openedInputs ${openSection === 'woman' ? 'open' : ''}`}>
                    <div>
                        <input type="checkbox" id="midi" />
                        <label htmlFor="midi"> Midi Dresses </label>
                    </div>
                    <div>
                        <input type="checkbox" id="maxi" />
                        <label htmlFor="maxi"> Maxi Dresses </label>
                    </div>
                    <div>
                        <input type="checkbox" id="prom" />
                        <label htmlFor="prom"> Prom Dresses </label>
                    </div>
                    <div>
                        <input type="checkbox" id="black" />
                        <label htmlFor="black"> Little Black Dresses </label>
                    </div>
                    <div>
                        <input type="checkbox" id="mini" />
                        <label htmlFor="mini"> Mini Dresses </label>
                    </div>
                </div>

               <div className={`inputDivs ${openSection === 'man' ? 'open' : ''}`} style={{ borderBottom: openSection === 'man' ? 0 : '1px solid rgb(200, 200, 200)' }}>
                    <div>
                        <input type="checkbox" id="man" />
                        <label htmlFor="man"> Man wear </label>
                    </div>
                    <span className="arrow" onClick={() => toggle('man')}><IoIosArrowDown /></span>
                </div>


                <div className={`openedInputs ${openSection === 'man' ? 'open' : ''}`}>
                    <div>
                        <input type="checkbox" id="manMidi" />
                        <label htmlFor="manMidi"> Man Dresses </label>
                    </div>
                    <div>
                        <input type="checkbox" id="manBlack" />
                        <label htmlFor="manBlack"> Man Black Dresses </label>
                    </div>
                    <div>
                        <input type="checkbox" id="manMini" />
                        <label htmlFor="manMini"> Man Mini Dresses </label>
                    </div>
                </div>

                <div className={`inputDivs ${openSection === 'children' ? 'open' : ''}`} style={{ borderBottom: openSection === 'children' ? 0 : '1px solid rgb(200, 200, 200)' }}>
                    <div>
                        <input type="checkbox" id="children" />
                        <label htmlFor="children"> Children </label>
                    </div>
                    <span className="arrow" onClick={() => toggle('children')}><IoIosArrowDown /></span>
                </div>


                <div className={`openedInputs ${openSection === 'children' ? 'open' : ''}`}>
                    <div>
                        <input type="checkbox" id="chiMidi" />
                        <label htmlFor="chiMidi"> Children Dresses </label>
                    </div>
                    <div>
                        <input type="checkbox" id="chiMini" />
                        <label htmlFor="chiMini">  Mini Dresses </label>
                    </div>
                </div>

               <div className={`inputDivs ${openSection === 'bags' ? 'open' : ''}`} style={{ borderBottom: openSection === 'bags' ? 0 : '1px solid rgb(200, 200, 200)' }}>
                    <div>
                        <input type="checkbox" id="bags" />
                        <label htmlFor="bags"> Bags & Purses </label>
                    </div>
                    <span className="arrow" onClick={() => toggle('bags')}><IoIosArrowDown /></span>
                </div>
                <div className={`openedInputs ${openSection === 'bags' ? 'open' : ''}`}>
                    <div>
                        <input type="checkbox" id="bagsSub" />
                        <label htmlFor="bagsSub"> Bags </label>
                    </div>
                    <div>
                        <input type="checkbox" id="purses" />
                        <label htmlFor="purses">  Purses </label>
                    </div>
                </div>
                <div className={`inputDivs ${openSection === 'eye' ? 'open' : ''}`} style={{ borderBottom: openSection === 'eye' ? 0 : '1px solid rgb(200, 200, 200)' }}>
                    <div>
                        <input type="checkbox" id="eye" />
                        <label htmlFor="eye"> Eyewear </label>
                    </div>
                    <span className="arrow" onClick={() => toggle('eye')}><IoIosArrowDown /></span>
                </div>
                <div className={`openedInputs ${openSection === 'eye' ? 'open' : ''}`}>
                    <div>
                        <input type="checkbox" id="style1" />
                        <label htmlFor="style1"> Eyewear Style 1 </label>
                    </div>
                    <div>
                        <input type="checkbox" id="style2" />
                        <label htmlFor="style2"> Eyewear Style 2 </label>
                    </div>
                    <div>
                        <input type="checkbox" id="style3" />
                        <label htmlFor="style3"> Eyewear Style 3 </label>
                    </div>
                </div>
                <div className={`inputDivs ${openSection === 'foot' ? 'open' : ''}`} style={{ borderBottom: openSection === 'foot' ? 0 : '1px solid rgb(200, 200, 200)' }}>
                    <div>
                        <input type="checkbox" id="foot" />
                        <label htmlFor="foot"> Footwear </label>
                    </div>
                    <span className="arrow" onClick={() => toggle('foot')}><IoIosArrowDown /></span>
                </div>
                <div className={`openedInputs ${openSection === 'foot' ? 'open' : ''}`}>
                    <div>
                        <input type="checkbox" id="foot1" />
                        <label htmlFor="foot1"> Footwear 1 </label>
                    </div>
                    <div>
                        <input type="checkbox" id="foot2" />
                        <label htmlFor="foot2"> Footwear 2 </label>
                    </div>
                    <div>
                        <input type="checkbox" id="foot3" />
                        <label htmlFor="foot3"> Footwear 3 </label>
                    </div>
                </div>
            </div>
        </div>
    )
}
