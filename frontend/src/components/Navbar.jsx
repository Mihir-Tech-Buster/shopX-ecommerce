import { useState, useContext } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { AuthContext } from "../context/AuthContext"

export default function Navbar() {
    const { cartCount } = useCart()
    const { user, logout } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    return (
        <header className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    ShopX
                </Link>

                <div className="navbar-search">
                    <input placeholder="Search for products, brands and more" />
                </div>

                <div className="navbar-actions">
                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'white' }}>
                            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Hello, {user.name}</span>
                            <button className="btn-login" onClick={handleLogout}>Logout</button>
                            {user.role === 'admin' && (
                                <Link to="/admin" className="btn-login" style={{ textDecoration: 'none' }}>Admin</Link>
                            )}
                        </div>
                    ) : (
                        <Link to="/login" className="btn-login" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>Login</Link>
                    )}
                    <Link to="/products" className="btn-cart">More</Link>
                    <Link to="/cart" className="btn-cart" style={{ position: 'relative' }}>
                        <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                            <path fill="white" d="M15.32 2.405H4.887C3 2.405 2.46.303 2.46.303C2.378.077 2.162 0 1.933 0H.443C.198 0 0 .198 0 .443v.114c0 .245.198.443.443.443h1.018c.243 1.583 1.346 6.57 1.346 6.57.113.56.621.968 1.192.968h7.942c.563 0 1.06-.396 1.185-.94l1.52-5.753c.091-.34-.14-.68-.485-.68M4.862 12.396a1.59 1.59 0 100 3.181 1.59 1.59 0 000-3.181m8.056 0a1.59 1.59 0 100 3.181 1.59 1.59 0 000-3.181" />
                        </svg>
                        Cart
                        {cartCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-12px',
                                background: '#ff6161',
                                color: 'white',
                                borderRadius: '50%',
                                padding: '2px 6px',
                                fontSize: '11px',
                                fontWeight: 'bold'
                            }}>
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </div>

            </div>
        </header>
    )
}