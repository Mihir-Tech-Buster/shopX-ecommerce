import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { placeOrder } from '../../services/api';

export default function Cart() {
    const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount, clearCart } = useCart();
    const { user, token } = useContext(AuthContext);
    const [orderPlacing, setOrderPlacing] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(null);
    const [orderError, setOrderError] = useState(null);

    const handlePlaceOrder = async () => {
        if (!user || !token) {
            alert('Please login to place an order!');
            return;
        }

        setOrderPlacing(true);
        setOrderError(null);

        try {
            const orderData = {
                items: cartItems.map(item => ({
                    product: item._id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    image: item.coverImage || item.image
                })),
                totalAmount: cartTotal,
                shippingAddress: {
                    street: '123 Main Street',
                    city: 'Mumbai',
                    state: 'Maharashtra',
                    pincode: '400001'
                }
            };

            const res = await placeOrder(orderData);
            setOrderSuccess(res.data.data.order);
            clearCart();
        } catch (err) {
            console.error('Order placement failed:', err);
            setOrderError(err.response?.data?.message || 'Failed to place order. Please try again.');
        } finally {
            setOrderPlacing(false);
        }
    };

    // Order success screen
    if (orderSuccess) {
        return (
            <div className="home-layout" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
                <div style={{ fontSize: '60px', marginBottom: '20px' }}>🎉</div>
                <h2 style={{ color: '#166534', marginBottom: '10px' }}>Order Placed Successfully!</h2>
                <p style={{ color: '#878787', marginBottom: '5px' }}>Your order has been confirmed</p>
                <p style={{ color: '#334155', fontWeight: '500', marginBottom: '20px' }}>Total: ₹{orderSuccess.totalAmount.toLocaleString('en-IN')}</p>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <Link to="/" style={{ background: '#2874f0', color: 'white', padding: '12px 40px', borderRadius: '2px', fontWeight: '500' }}>Continue Shopping</Link>
                </div>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="home-layout" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
                <img src="/images/shopx-empty-cart.png" alt="empty cart" style={{ width: '250px', marginBottom: '20px' }} />
                <h3>Your cart is empty!</h3>
                <p style={{ color: '#878787', marginBottom: '20px' }}>Add items to it now.</p>
                <Link to="/" style={{ background: '#2874f0', color: 'white', padding: '12px 60px', borderRadius: '2px', fontWeight: '500' }}>Shop Now</Link>
            </div>
        );
    }

    return (
        <div className="home-layout">
            <div className="container" style={{ display: 'flex', gap: '20px', paddingTop: '20px', alignItems: 'flex-start' }}>
                
                {/* Cart Items List */}
                <div style={{ flex: 1, background: 'white', borderRadius: '2px', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)' }}>
                    <div style={{ padding: '20px', borderBottom: '1px solid #f0f0f0' }}>
                        <h2 style={{ fontSize: '18px', fontWeight: '500' }}>My Cart ({cartCount})</h2>
                    </div>

                    {cartItems.map(item => {
                        const itemId = item._id || item.id;
                        const itemImage = item.coverImage || item.image;
                        return (
                            <div key={itemId} style={{ display: 'flex', padding: '24px', borderBottom: '1px solid #f0f0f0' }}>
                                <div style={{ width: '120px', marginRight: '20px' }}>
                                    <img src={itemImage} alt={item.name} style={{ width: '100%', height: '100px', objectFit: 'contain' }} />
                                    <div style={{ display: 'flex', alignItems: 'center', marginTop: '15px', gap: '10px', justifyContent: 'center' }}>
                                        <button 
                                            onClick={() => updateQuantity(itemId, -1)}
                                            style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'white', border: '1px solid #e0e0e0', fontWeight: 'bold' }}
                                        >-</button>
                                        <span style={{ fontWeight: '500' }}>{item.quantity}</span>
                                        <button 
                                            onClick={() => updateQuantity(itemId, 1)}
                                            style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'white', border: '1px solid #e0e0e0', fontWeight: 'bold' }}
                                        >+</button>
                                    </div>
                                </div>
                                
                                <div style={{ flex: 1}}>
                                    <h3 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '10px' }}>{item.name}</h3>
                                    <div style={{ color: '#878787', fontSize: '14px', marginBottom: '15px' }}>Category: {item.category}</div>
                                    <div style={{ fontSize: '18px', fontWeight: '600' }}>₹{item.price.toLocaleString('en-IN')}</div>
                                    
                                    <button 
                                        onClick={() => removeFromCart(itemId)}
                                        style={{ marginTop: '20px', background: 'transparent', color: '#212121', fontWeight: '600', fontSize: '16px' }}
                                    >
                                        REMOVE
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                    
                    {orderError && (
                        <div style={{ padding: '12px 24px', background: '#fee2e2', color: '#b91c1c', fontWeight: '500' }}>
                            ⚠️ {orderError}
                        </div>
                    )}

                    <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'flex-end', boxShadow: '0 -2px 10px 0 rgba(0,0,0,.1)' }}>
                        <button 
                            onClick={handlePlaceOrder}
                            disabled={orderPlacing}
                            style={{ 
                                background: orderPlacing ? '#94a3b8' : '#fb641b', 
                                color: 'white', padding: '16px 30px', fontWeight: '600', 
                                fontSize: '16px', borderRadius: '2px', cursor: orderPlacing ? 'wait' : 'pointer' 
                            }}
                        >
                            {orderPlacing ? 'PLACING ORDER...' : 'PLACE ORDER'}
                        </button>
                    </div>
                </div>

                {/* Price Details Sidebar */}
                <div style={{ width: '380px', background: 'white', borderRadius: '2px', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)', position: 'sticky', top: '76px' }}>
                    <div style={{ padding: '15px 24px', borderBottom: '1px solid #f0f0f0', color: '#878787', fontWeight: '600' }}>
                        PRICE DETAILS
                    </div>
                    <div style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '16px' }}>
                            <span>Price ({cartCount} items)</span>
                            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '16px' }}>
                            <span>Delivery Charges</span>
                            <span style={{ color: '#388e3c' }}>Free</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', margin: '20px 0', fontSize: '18px', fontWeight: '600', padding: '20px 0', borderTop: '1px dashed #e0e0e0', borderBottom: '1px dashed #e0e0e0' }}>
                            <span>Total Amount</span>
                            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                        </div>
                        <div style={{ color: '#388e3c', fontWeight: '600' }}>
                            You will save money on this order
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}