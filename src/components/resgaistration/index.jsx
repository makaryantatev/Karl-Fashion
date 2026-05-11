import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../assets/css/auth.css';

export default function Resgaistration({ login }) {
    const [isSignUp, setIsSignUp] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const users = JSON.parse(localStorage.getItem('users') || '[]');

        if (isSignUp) {
            if (users.some(u => u.email === formData.email)) {
                setError('User with this email already exists.');
                return;
            }
            const newUser = { ...formData, id: Date.now() };
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            setIsSignUp(false); // Switch to sign-in after sign-up
            setFormData({ ...formData, password: '' }); // Keep email/username but clear password
            setError('Account created successfully! Please sign in.');
        } else {
            const user = users.find(u => u.email === formData.email && u.password === formData.password);
            if (user) {
                login(user);
                navigate('/profile'); // Redirect to profile after sign-in
            } else {
                setError('Invalid email or password.');
            }
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h2>{isSignUp ? 'Sign Up' : 'Sign In'}</h2>
                {error && <p className="error-message">{error}</p>}
                <form onSubmit={handleSubmit}>
                    {isSignUp && (
                        <div className="form-group">
                            <label htmlFor="username">Username</label>
                            <input type="text" id="username" name="username" value={formData.username} onChange={handleChange}  required/>
                        </div>
                    )}
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required />
                    </div>
                    <button type="submit" className="auth-button">
                        {isSignUp ? 'Create Account' : 'Sign In'}
                    </button>
                </form>
                <p className="toggle-auth">
                    {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                    <span onClick={() => setIsSignUp(!isSignUp)}>
                        {isSignUp ? ' Sign In' : ' Sign Up'}
                    </span>
                </p>
            </div>
        </div>
    );
}
