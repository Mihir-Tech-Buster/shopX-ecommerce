import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ProductCard from '../../components/ProductCard';
import CategoriesBar from '../../components/CategoriesBar';
import { fetchAllProducts } from '../../services/api';
import localProducts from '../../data/products';

export default function Category() {
    const { categoryName } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadCategoryProducts = async () => {
            try {
                setLoading(true);
                setError(null);
                const res = await fetchAllProducts(`?category=${categoryName}`);
                const apiProducts = res.data.data.products;
                if (apiProducts && apiProducts.length > 0) {
                    setProducts(apiProducts);
                } else {
                    // Fallback to local data filtered by category
                    setProducts(localProducts.filter(p => p.category === categoryName));
                }
            } catch (err) {
                console.log('API unavailable, using local data for category:', categoryName);
                // Fallback to local data filtered by category
                const filtered = localProducts.filter(p => p.category === categoryName);
                setProducts(filtered);
            } finally {
                setLoading(false);
            }
        };
        loadCategoryProducts();
    }, [categoryName]);

    return (
        <div className="home-layout">
            <CategoriesBar />
            
            <div className="container">
                <div className="home-section" style={{ marginTop: '20px' }}>
                    <h2 className="section-title">Explore {categoryName}</h2>
                    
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
                        <p style={{ padding: '20px 0' }}>No products found in this category.</p>
                    ) : (
                        <div className="grid">
                            {products.map(p => (
                                <ProductCard key={p._id || p.id} product={p} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
