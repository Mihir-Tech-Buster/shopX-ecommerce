import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function LoginModal({ close }) {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login, register } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        let result;
        if (isLogin) {
            result = await login(formData.email, formData.password);
        } else {
            result = await register(formData.name, formData.email, formData.password);
        }

        if (result.success) {
            close();
        } else {
            if (result.status === 401 || result.status === 404 || result.message.includes('Incorrect')) {
                setError("Invalid Username or Password");
            } else {
                setError(result.message);
            }
        }
        setIsLoading(false);
    };

    return (
        <div className="modal" onClick={close} style={{ zIndex: 9999 }}>
            <div className="modal-box" style={{ flexDirection: 'row', width: '700px', height: '520px', padding: 0, position: 'relative', overflow: 'visible' }} onClick={e => e.stopPropagation()}>
                
                {/* Floating close button intersecting the exact corner */}
                <button 
                    onClick={close} 
                    style={{ 
                        position: 'absolute', 
                        right: '-30px', 
                        top: '-15px', 
                        background: 'transparent', 
                        color: 'white', 
                        border: 'none', 
                        fontSize: '36px', 
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer', 
                        zIndex: 100
                    }}
                >
                    &times;
                </button>


                <div className="modal-left" style={{ width: '40%', display: 'flex', flexDirection: 'column', padding: '40px 30px' }}>
                    <h2 style={{ fontSize: '28px', marginBottom: '16px' }}>{isLogin ? "Login" : "Looks like you're new here!"}</h2>
                    <p style={{ fontSize: '18px', lineHeight: '1.5' }}>{isLogin ? "Get access to your Orders, Wishlist and Recommendations" : "Sign up with your details to get started"}</p>
                    <img src="/images/shopx-login.png" alt="login background" style={{ marginTop: 'auto', width: '100%', objectFit: 'contain' }} />
                </div>

                <div className="modal-right" style={{ width: '60%', padding: '40px 35px', display: 'flex', flexDirection: 'column' }}>
                    {error && <div style={{ color: '#ef4444', marginBottom: '10px', fontSize: '14px', background: '#fee2e2', padding: '10px', borderRadius: '4px' }}>{error}</div>}
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>

                        {!isLogin && (
                            <input
                                type="text"
                                placeholder="Enter your Name"
                                required
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                            />
                        )}

                        <input
                            type="email"
                            placeholder="Enter Email Address"
                            required
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                        />

                        <input
                            type="password"
                            placeholder="Enter Password"
                            required
                            value={formData.password}
                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                        />

                        <div style={{ fontSize: '12px', color: '#878787', marginTop: '10px' }}>
                            By continuing, you agree to ShopX's Terms of Use and Privacy Policy.
                        </div>

                        <button type="submit" disabled={isLoading} style={{ marginTop: '10px', background: '#fb641b', color: 'white', padding: '16px', fontSize: '15px', fontWeight: '500', border: 'none', borderRadius: '2px', cursor: isLoading ? 'not-allowed' : 'pointer', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)' }}>
                            {isLoading ? "Please wait..." : (isLogin ? "Login" : "Continue")}
                        </button>

                        <div
                            style={{ margin: 'auto 0 20px 0', textAlign: 'center', color: '#2874f0', fontWeight: '500', cursor: 'pointer', fontSize: '14px' }}
                            onClick={() => setIsLogin(!isLogin)}
                        >
                            {isLogin ? "New to ShopX? Create an account" : "Existing User? Log in"}
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}