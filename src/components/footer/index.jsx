import '../../assets/css/footer.css';
import { FaPinterest } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import karlImg from '../../assets/images/karl.png'

export default function FooterDiv() {
    return (
        <>
            <footer>
                <div className='ftdiv1'>
                    <div>
                        <img src={karlImg} alt="karl img" />
                        <br /> <br />
                        <p>Copyright ©2026 All rights reserved | This template is made with  by <br /> <span>Colorlib</span></p>
                    </div>
                    <div>
                        <ul>
                            <li>About</li>
                            <li>Blog</li>
                            <li>Faq</li>
                            <li>Returns</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <div>
                        <ul>
                            <li>My Account</li>
                            <li>Shipping</li>
                            <li>Our Policies</li>
                            <li>Afiliates</li>
                        </ul>
                    </div>
                    <div className='inputDiv'>
                        <p>Subscribe to our newsletter</p>
                        <input type="text" placeholder='Your email here' />
                        <button>SUBSCRIBE</button>
                    </div>
                </div>
                <hr />
                <div className='ftdiv2'>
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
            </footer>
        </>
    )
}