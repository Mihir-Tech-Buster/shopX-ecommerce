import { useProducts } from "../../context/ProductContext"
import ProductCard from "../../components/ProductCard"
import CategoriesBar from "../../components/CategoriesBar"

export default function Products() {
    const { products, loading, error } = useProducts();

    return (
        <div className="home-layout">
            <CategoriesBar />
            
            <div className="container">
                <div className="home-section" style={{ marginTop: '20px' }}>
                    <h2 className="section-title">All Products</h2>
                    
                    {loading ? (
                        <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
                            <div style={{
                                width: '40px', height: '40px', border: '4px solid #f0f0f0',
                                borderTop: '4px solid #2874f0', borderRadius: '50%',
                                animation: 'spin 0.8s linear infinite'
                            }} />
                        </div>
                    ) : error ? (
                        <p style={{ padding: '20px 0', color: '#b91c1c' }}>⚠️ {error}</p>
                    ) : products.length === 0 ? (
                        <p style={{ padding: '20px 0', color: '#878787' }}>No products available yet.</p>
                    ) : (
                        <div className="grid">
                            {products.map(p => (
                                <ProductCard key={p._id} product={p} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}