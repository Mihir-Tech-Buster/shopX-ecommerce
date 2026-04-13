import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import CategoriesBar from '../../components/CategoriesBar';
import { fetchProductById } from '../../services/api';
import localProducts from '../../data/products';

export default function ProductDetails() {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadProduct = async () => {
            try {
                setLoading(true);
                setError(null);
                const res = await fetchProductById(id);
                setProduct(res.data.data.product);
            } catch (err) {
                // Fallback to local data
                const localProduct = localProducts.find(p => 
                    p._id === id || String(p.id) === String(id) || String(p._id) === String(id)
                );
                if (localProduct) {
                    setProduct(localProduct);
                } else {
                    console.error('Failed to fetch product:', err);
                    setError(err.response?.data?.message || 'Product not found');
                }
            } finally {
                setLoading(false);
            }
        };
        loadProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="home-layout">
                <CategoriesBar />
                <div className="container" style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
                    <div style={{
                        width: '40px', height: '40px', border: '4px solid #f0f0f0',
                        borderTop: '4px solid #2874f0', borderRadius: '50%',
                        animation: 'spin 0.8s linear infinite'
                    }} />
                </div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="home-layout">
                <CategoriesBar />
                <div className="container" style={{ padding: '40px', textAlign: 'center' }}>
                    <h2 style={{ color: '#b91c1c', marginBottom: '10px' }}>⚠️ {error || 'Product not found'}</h2>
                    <p style={{ color: '#878787' }}>The product you're looking for doesn't exist or was removed.</p>
                </div>
            </div>
        );
    }

    const productImage = product.coverImage || product.image;
    const productId = product._id || product.id;

    return (
        <div className="home-layout">
            <CategoriesBar />
            <div className="container" style={{ display: 'flex', gap: '30px', background: 'white', padding: '24px', marginTop: '20px', borderRadius: '2px', boxShadow: '0 1px 2px 0 rgba(0,0,0,.16)' }}>
                
                <div style={{ width: '40%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ border: '1px solid #f0f0f0', padding: '20px', height: '450px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <img src={productImage} alt={product.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button 
                            onClick={() => addToCart({ ...product, _id: productId, coverImage: productImage })}
                            style={{ flex: 1, padding: '16px', background: '#ff9f00', color: 'white', fontSize: '16px', fontWeight: '600', borderRadius: '2px', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)' }}
                        >
                            ADD TO CART
                        </button>
                        <button style={{ flex: 1, padding: '16px', background: '#fb641b', color: 'white', fontSize: '16px', fontWeight: '600', borderRadius: '2px', boxShadow: '0 1px 2px 0 rgba(0,0,0,.2)' }}>
                            BUY NOW
                        </button>
                    </div>
                </div>

                <div style={{ width: '60%' }}>
                    <div style={{ color: '#878787', fontSize: '14px', marginBottom: '8px' }}>{product.category}</div>
                    <h1 style={{ fontSize: '24px', fontWeight: '400', color: '#212121', marginBottom: '15px' }}>{product.name}</h1>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                        <span style={{ background: '#388e3c', color: 'white', padding: '2px 6px', borderRadius: '3px', fontSize: '14px', fontWeight: '600' }}>{product.ratingsAverage || 4.5} ★</span>
                        <span style={{ color: '#878787', fontSize: '14px', fontWeight: '500' }}>{product.ratingsQuantity || 0} Ratings</span>
                        <img src="/images/shopXassured.png" alt="shopXassured" style={{ height: '21px', marginLeft: '10px' }} />
                    </div>

                    <div style={{ fontSize: '28px', fontWeight: '500', marginBottom: '5px' }}>
                        ₹{product.price.toLocaleString('en-IN')}
                    </div>
                    {product.priceDiscount && (
                        <div style={{ color: '#388e3c', fontSize: '14px', fontWeight: '500', marginBottom: '10px' }}>
                            {Math.round(((product.price - product.priceDiscount) / product.price) * 100)}% off — ₹{product.priceDiscount.toLocaleString('en-IN')}
                        </div>
                    )}
                    <div style={{ color: '#388e3c', fontSize: '14px', fontWeight: '500', marginBottom: '20px' }}>Special Price!</div>

                    {product.description && (
                        <div style={{ marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '8px' }}>Description</h3>
                            <p style={{ color: '#475569', fontSize: '14px', lineHeight: '1.6' }}>{product.description}</p>
                        </div>
                    )}

                    {product.brand && (
                        <div style={{ marginBottom: '20px', fontSize: '14px' }}>
                            <span style={{ color: '#878787' }}>Brand: </span>
                            <span style={{ fontWeight: '500' }}>{product.brand}</span>
                        </div>
                    )}

                    {product.stock !== undefined && (
                        <div style={{ marginBottom: '20px', fontSize: '14px' }}>
                            <span style={{ color: '#878787' }}>Availability: </span>
                            <span style={{ color: product.stock > 0 ? '#388e3c' : '#b91c1c', fontWeight: '500' }}>
                                {product.stock > 0 ? `In Stock (${product.stock} left)` : 'Out of Stock'}
                            </span>
                        </div>
                    )}

                    <h3 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '10px' }}>Available Offers</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                            <img src="https://cdn-icons-png.flaticon.com/24/1611/1611179.png" alt="tag" style={{ width: '18px' }} />
                            <span><strong style={{ fontWeight: '500'}}>Bank Offer</strong> 10% off on Select Credit Cards, up to ₹1000. On orders of ₹5000 and above</span>
                        </li>
                        <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                            <img src="https://cdn-icons-png.flaticon.com/24/1611/1611179.png" alt="tag" style={{ width: '18px' }} />
                            <span><strong style={{ fontWeight: '500'}}>Bank Offer</strong> 5% Cashback on ShopX Axis Bank Card</span>
                        </li>
                        <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                            <img src="https://cdn-icons-png.flaticon.com/24/1611/1611179.png" alt="tag" style={{ width: '18px' }} />
                            <span><strong style={{ fontWeight: '500'}}>Special Price</strong> Get extra 15% off (price inclusive of cashback/coupon)</span>
                        </li>
                    </ul>
                </div>

            </div>
        </div>
    );
}