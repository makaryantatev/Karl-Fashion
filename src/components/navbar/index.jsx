import { Link } from "react-router-dom";
import { LuTvMinimal } from "react-icons/lu";
import { TbDeviceIpad } from "react-icons/tb";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { FaHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import logo from "../../assets/images/logo.png";
import '../../assets/css/navbar.css';
import { IoIosArrowUp } from "react-icons/io";


export default function Navbar() {
    return (
        <>
            <nav>
                <div className="nav-div1">
                    <div className="logo-span">
                        <Link to="/">
                            <img src={logo} alt="logo" />
                        </Link>
                    </div>
                    <div className="karl-span">
                        +   KARL
                    </div>
                </div>
                <div className="nav-div2">
                    <Link to="/">
                        <span><LuTvMinimal /></span>
                    </Link>
                    <Link to="/">
                        <span><TbDeviceIpad /></span>
                    </Link>
                    <Link to="/">
                        <span><MdOutlinePhoneAndroid /></span>
                    </Link>
                    <Link to="/">
                        <span><FaHeart /></span>
                    </Link>
                    <Link to="/">
                        <span className="cart"><FaShoppingCart /></span>
                    </Link>
                    <Link to="/">
                        <span><IoMdClose /></span>
                    </Link>
                </div>
            </nav>
            <div id="scrollUp">
                <span>
                    <IoIosArrowUp/>
                </span>
            </div>
        </>
    )
}
