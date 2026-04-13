import { useProducts } from "../../context/ProductContext"
import ProductCard from "../../components/ProductCard"
import CategoriesBar from "../../components/CategoriesBar"
import { Link } from "react-router-dom"

export default function Home() {
    const { products, loading, error } = useProducts();

    // Group products by category
    const getProductsByCategory = (categoryName) => {
        if (!products || products.length === 0) return [];
        return products.filter(p => p.category === categoryName);
    };

    // Pick up to 8 products for the "For You" section (spread across categories)
    const getForYouProducts = () => {
        if (!products || products.length === 0) return [];
        
        // Group by category, take 2 from each
        const byCategory = {};
        products.forEach(p => {
            if (!byCategory[p.category]) byCategory[p.category] = [];
            byCategory[p.category].push(p);
        });

        const picked = [];
        Object.values(byCategory).forEach(catProducts => {
            picked.push(...catProducts.slice(0, 2));
        });
        return picked.slice(0, 10);
    };

    const forYouProducts = getForYouProducts();
    const mobileProducts = getProductsByCategory("Mobiles");
    const electronicsProducts = getProductsByCategory("Electronics");
    const fashionProducts = getProductsByCategory("Fashion");
    const sportsProducts = getProductsByCategory("Sports");

    return (
        <div className="home-layout">
            <CategoriesBar />
            
            <div className="container">
                {/* Hero Banner */}
                <div className="banner">
                    <img src="/images/shopx-banner-1.png" alt="ShopX Mega Sale" />
                </div>

                {/* For You Section */}
                <div className="home-section">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0f0f0', paddingBottom: '10px', marginBottom: '15px' }}>
                        <h2 style={{ fontSize: '22px', fontWeight: '500' }}>For You (Top Picks)</h2>
                        <Link to="/products" style={{ background: '#2874f0', color: 'white', padding: '8px 20px', borderRadius: '2px', fontSize: '13px', fontWeight: '600' }}>VIEW ALL</Link>
                    </div>
                    
                    {loading ? (
                        <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
                            <div className="loading-spinner" style={{
                                width: '40px', height: '40px', border: '4px solid #f0f0f0',
                                borderTop: '4px solid #2874f0', borderRadius: '50%',
                                animation: 'spin 0.8s linear infinite'
                            }} />
                        </div>
                    ) : error ? (
                        <p style={{ padding: '20px 0', color: '#b91c1c' }}>⚠️ {error}</p>
                    ) : (
                        <div className="grid">
                            {forYouProducts.map(p => (
                                <ProductCard key={p._id || p.id} product={p} />
                            ))}
                        </div>
                    )}
                </div>

                {/* Best of Mobiles */}
                {mobileProducts.length > 0 && (
                    <div className="home-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0f0f0', paddingBottom: '10px', marginBottom: '15px' }}>
                            <h2 style={{ fontSize: '22px', fontWeight: '500' }}>📱 Best of Mobiles</h2>
                            <Link to="/category/Mobiles" style={{ background: '#2874f0', color: 'white', padding: '8px 20px', borderRadius: '2px', fontSize: '13px', fontWeight: '600' }}>VIEW ALL</Link>
                        </div>
                        <div className="grid">
                            {mobileProducts.map(p => (
                                <ProductCard key={p._id || p.id} product={p} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Second Banner */}
                <div className="banner">
                    <img src="/images/shopx-banner-2.png" alt="ShopX Best Deals" />
                </div>

                {/* Best of Electronics */}
                {electronicsProducts.length > 0 && (
                    <div className="home-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0f0f0', paddingBottom: '10px', marginBottom: '15px' }}>
                            <h2 style={{ fontSize: '22px', fontWeight: '500' }}>🎧 Best of Electronics</h2>
                            <Link to="/category/Electronics" style={{ background: '#2874f0', color: 'white', padding: '8px 20px', borderRadius: '2px', fontSize: '13px', fontWeight: '600' }}>VIEW ALL</Link>
                        </div>
                        <div className="grid">
                            {electronicsProducts.map(p => (
                                <ProductCard key={p._id || p.id} product={p} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Fashion Corner */}
                {fashionProducts.length > 0 && (
                    <div className="home-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0f0f0', paddingBottom: '10px', marginBottom: '15px' }}>
                            <h2 style={{ fontSize: '22px', fontWeight: '500' }}>👗 Fashion Corner</h2>
                            <Link to="/category/Fashion" style={{ background: '#2874f0', color: 'white', padding: '8px 20px', borderRadius: '2px', fontSize: '13px', fontWeight: '600' }}>VIEW ALL</Link>
                        </div>
                        <div className="grid">
                            {fashionProducts.map(p => (
                                <ProductCard key={p._id || p.id} product={p} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Sports & Fitness */}
                {sportsProducts.length > 0 && (
                    <div className="home-section">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0f0f0', paddingBottom: '10px', marginBottom: '15px' }}>
                            <h2 style={{ fontSize: '22px', fontWeight: '500' }}>🏏 Sports & Fitness</h2>
                            <Link to="/category/Sports" style={{ background: '#2874f0', color: 'white', padding: '8px 20px', borderRadius: '2px', fontSize: '13px', fontWeight: '600' }}>VIEW ALL</Link>
                        </div>
                        <div className="grid">
                            {sportsProducts.map(p => (
                                <ProductCard key={p._id || p.id} product={p} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Footer */}
                <footer style={{ 
                    background: '#172337', 
                    color: '#999', 
                    padding: '40px 30px 20px', 
                    marginTop: '20px',
                    borderRadius: '2px',
                    fontSize: '14px'
                }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px', marginBottom: '30px' }}>
                        <div>
                            <h4 style={{ color: '#878787', marginBottom: '12px', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>About</h4>
                            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <li>Contact Us</li>
                                <li>About Us</li>
                                <li>Careers</li>
                                <li>ShopX Stories</li>
                            </ul>
                        </div>
                        <div>
                            <h4 style={{ color: '#878787', marginBottom: '12px', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Help</h4>
                            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <li>Payments</li>
                                <li>Shipping</li>
                                <li>Cancellation & Returns</li>
                                <li>FAQ</li>
                            </ul>
                        </div>
                        <div>
                            <h4 style={{ color: '#878787', marginBottom: '12px', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Policy</h4>
                            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <li>Return Policy</li>
                                <li>Terms Of Use</li>
                                <li>Security</li>
                                <li>Privacy</li>
                            </ul>
                        </div>
                        <div>
                            <h4 style={{ color: '#878787', marginBottom: '12px', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Mail Us</h4>
                            <p style={{ fontSize: '12px', lineHeight: '1.6' }}>
                                ShopX Internet Private Limited,<br/>
                                Buildings Alyssa, Begonia &<br/>
                                Clove Embassy Tech Village,<br/>
                                Outer Ring Road, Bangalore,<br/>
                                560103, India
                            </p>
                        </div>
                    </div>
                    <div style={{ borderTop: '1px solid #2d3a4b', paddingTop: '15px', textAlign: 'center', color: '#878787', fontSize: '12px' }}>
                        © 2024-2026 ShopX.com — All Rights Reserved
                    </div>
                </footer>
            </div>
        </div>
    )
}