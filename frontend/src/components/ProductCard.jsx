import { motion } from "framer-motion"
import { useCart } from "../context/CartContext"
import { Link } from "react-router-dom"

export default function ProductCard({ product }) {
    const { addToCart } = useCart()

    // Use _id (MongoDB) with fallback to id (for compatibility)
    const productId = product._id || product.id;
    // Use coverImage (backend field) with fallback to image
    const productImage = product.coverImage || product.image;

    return (
        <motion.div
            className="product-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}
            transition={{ duration: 0.3 }}
        >
            <Link to={`/product/${productId}`} className="product-img-container">
                <motion.img
                    src={productImage}
                    alt={product.name}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                />
            </Link>

            <Link to={`/product/${productId}`}>
                <h3 className="product-title">{product.name}</h3>
            </Link>
            <span className="product-category">{product.category}</span>

            <div className="product-price-row">
                <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
                <img src="/images/shopXassured.png" alt="shopXassured" className="shopXassured" />
            </div>

            <motion.button
                className="btn-add-cart"
                whileTap={{ scale: 0.95 }}
                onClick={() => addToCart({ ...product, _id: productId, coverImage: productImage })}
            >
                Add to Cart
            </motion.button>
        </motion.div>
    )
}