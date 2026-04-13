import { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { fetchAllProducts, fetchProductById, createProduct as apiCreateProduct, updateProduct as apiUpdateProduct, deleteProduct as apiDeleteProduct } from '../services/api';
import localProducts from '../data/products';

const ProductContext = createContext();

export function ProductProvider({ children }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isUsingLocalData, setIsUsingLocalData] = useState(false);

    // Fetch all products from backend, fallback to local data
    const loadProducts = useCallback(async (queryParams = '') => {
        try {
            setLoading(true);
            setError(null);
            const res = await fetchAllProducts(queryParams);
            const apiProducts = res.data.data.products;
            if (apiProducts && apiProducts.length > 0) {
                setProducts(apiProducts);
                setIsUsingLocalData(false);
            } else {
                // API returned empty, use local data
                setProducts(localProducts);
                setIsUsingLocalData(true);
            }
        } catch (err) {
            console.log('API unavailable, using local product data');
            // Graceful fallback to local data
            if (queryParams) {
                // Filter local products by category if query param exists
                const categoryMatch = queryParams.match(/category=([^&]+)/);
                if (categoryMatch) {
                    const category = decodeURIComponent(categoryMatch[1]);
                    setProducts(localProducts.filter(p => p.category === category));
                } else {
                    setProducts(localProducts);
                }
            } else {
                setProducts(localProducts);
            }
            setIsUsingLocalData(true);
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch single product by ID
    const getProductById = async (id) => {
        try {
            const res = await fetchProductById(id);
            return res.data.data.product;
        } catch (err) {
            // Fallback: find in local data
            const localProduct = localProducts.find(p => 
                p._id === id || p.id === Number(id) || String(p._id) === String(id)
            );
            if (localProduct) return localProduct;
            throw err;
        }
    };

    // Create product (admin)
    const createProduct = async (productData) => {
        try {
            const res = await apiCreateProduct(productData);
            // Refresh product list
            await loadProducts();
            return res.data.data.product;
        } catch (err) {
            console.error('Failed to create product:', err);
            throw err;
        }
    };

    // Update product (admin)
    const updateProduct = async (id, productData) => {
        try {
            const res = await apiUpdateProduct(id, productData);
            // Refresh product list
            await loadProducts();
            return res.data.data.product;
        } catch (err) {
            console.error('Failed to update product:', err);
            throw err;
        }
    };

    // Delete product (admin)
    const removeProduct = async (id) => {
        try {
            await apiDeleteProduct(id);
            // Refresh product list
            await loadProducts();
        } catch (err) {
            console.error('Failed to delete product:', err);
            throw err;
        }
    };

    // Load products on mount
    useEffect(() => {
        loadProducts();
    }, [loadProducts]);

    return (
        <ProductContext.Provider value={{
            products,
            loading,
            error,
            isUsingLocalData,
            loadProducts,
            getProductById,
            createProduct,
            updateProduct,
            removeProduct
        }}>
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error('useProducts must be used within a ProductProvider');
    }
    return context;
}

export default ProductContext;
