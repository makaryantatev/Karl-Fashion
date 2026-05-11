import HeaderDiv from "../../components/headerDiv";
import Navbar from "../../components/navbar";
import { Link, useNavigate } from 'react-router-dom';
import '../../assets/css/headerDiv.css';

export default function Header({ menu, setMenu, cart, user, logout }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header>
            {/* <Navbar /> */}
            <div className="user-bar">
                {user && user.email ? (
                    <div className="user-info">
                        <Link to="/profile" style={{ color: 'white', textDecoration: 'none' }}>
                            <span>Welcome, {user.username || user.email}</span>
                        </Link>
                        <button onClick={handleLogout} className="logout-btn">Logout</button>
                    </div>
                ) : (
                    <Link to="/resgaistration" className="login-link">Register / Login</Link>
                )}
            </div>
            <HeaderDiv menu={menu} setMenu={setMenu} cart={cart} />
        </header>
    )
}
