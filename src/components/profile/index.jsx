import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import '../../assets/css/profile.css';

export default function Profile({ user, logout }) {
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/resgaistration');
        }
    }, [user, navigate]);

    if (!user) return null;

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="profile-container">
            <div className="profile-box">
                <h2>Your Profile</h2>
                <div className="profile-details">
                    <div className="detail-item">
                        <label>Username:</label>
                        <span>{user.username}</span>
                    </div>
                    <div className="detail-item">
                        <label>Email:</label>
                        <span>{user.email}</span>
                    </div>
                </div>
                <button onClick={handleLogout} className="logout-button">
                    Logout
                </button>
            </div>
        </div>
    );
}
