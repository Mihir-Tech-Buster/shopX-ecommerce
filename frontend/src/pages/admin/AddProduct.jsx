import { useState } from "react";
import { useProducts } from "../../context/ProductContext";

export default function AddProduct() {
    const { createProduct } = useProducts();
    const [formData, setFormData] = useState({ 
        name: '', category: 'Mobiles', price: '', coverImage: '', 
        description: '', brand: '', stock: '', priceDiscount: '' 
    });
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setMessage(null);

        try {
            const productData = {
                name: formData.name,
                category: formData.category,
                price: Number(formData.price),
                coverImage: formData.coverImage,
                description: formData.description,
                brand: formData.brand,
                stock: Number(formData.stock) || 0,
            };
            if (formData.priceDiscount) {
                productData.priceDiscount = Number(formData.priceDiscount);
            }

            await createProduct(productData);
            setMessage({ type: 'success', text: `Product "${formData.name}" added successfully!` });
            setFormData({ name: '', category: 'Mobiles', price: '', coverImage: '', description: '', brand: '', stock: '', priceDiscount: '' });
        } catch (err) {
            const errMsg = err.response?.data?.message || 'Failed to add product. Please check all fields.';
            setMessage({ type: 'error', text: errMsg });
        } finally {
            setSubmitting(false);
        }
    };

    const inputStyle = { width: "100%", padding: "12px", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "14px", marginTop: "6px" };
    const labelStyle = { fontSize: "14px", fontWeight: "600", color: "#475569" };

    return (
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <h1 style={{ fontSize: "24px", color: "#1e293b", marginBottom: "30px", fontWeight: "600" }}>Add New Product</h1>
            
            {message && (
                <div style={{ 
                    padding: "12px 16px", borderRadius: "6px", marginBottom: "20px", fontWeight: "500",
                    background: message.type === 'success' ? '#dcfce7' : '#fee2e2',
                    color: message.type === 'success' ? '#166534' : '#b91c1c',
                    border: `1px solid ${message.type === 'success' ? '#bbf7d0' : '#fecaca'}`
                }}>
                    {message.type === 'success' ? '✅' : '⚠️'} {message.text}
                </div>
            )}

            <div style={{ background: "white", padding: "30px", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                        <div>
                            <label style={labelStyle}>Product Name *</label>
                            <input required style={inputStyle} placeholder="e.g. iPhone 15 Pro" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                        </div>
                        <div>
                            <label style={labelStyle}>Category *</label>
                            <select style={inputStyle} value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                                <option value="Mobiles">Mobiles</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Fashion">Fashion</option>
                                <option value="Sports">Sports</option>
                                <option value="Food">Food</option>
                                <option value="Home">Home</option>
                                <option value="Beauty">Beauty</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                        <div>
                            <label style={labelStyle}>Price (₹) *</label>
                            <input required type="number" style={inputStyle} placeholder="e.g. 59999" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                        </div>
                        <div>
                            <label style={labelStyle}>Discount Price (₹)</label>
                            <input type="number" style={inputStyle} placeholder="e.g. 49999 (optional)" value={formData.priceDiscount} onChange={e => setFormData({...formData, priceDiscount: e.target.value})} />
                        </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                        <div>
                            <label style={labelStyle}>Brand *</label>
                            <input required style={inputStyle} placeholder="e.g. Apple, Samsung" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} />
                        </div>
                        <div>
                            <label style={labelStyle}>Stock Quantity *</label>
                            <input required type="number" style={inputStyle} placeholder="e.g. 50" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} />
                        </div>
                    </div>

                    <div>
                        <label style={labelStyle}>Cover Image URL *</label>
                        <input required style={inputStyle} placeholder="https://example.com/image.jpg" value={formData.coverImage} onChange={e => setFormData({...formData, coverImage: e.target.value})} />
                    </div>

                    <div>
                        <label style={labelStyle}>Description *</label>
                        <textarea required style={{ ...inputStyle, minHeight: "120px", resize: "vertical" }} placeholder="Detailed description of the product" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                    </div>

                    <div style={{ marginTop: "10px", display: "flex", justifyContent: "flex-end", gap: "15px" }}>
                        <button type="button" onClick={() => setFormData({ name: '', category: 'Mobiles', price: '', coverImage: '', description: '', brand: '', stock: '', priceDiscount: '' })} style={{ padding: "12px 24px", background: "white", border: "1px solid #cbd5e1", borderRadius: "6px", fontWeight: "600", color: "#475569", cursor: "pointer" }}>Clear</button>
                        <button type="submit" disabled={submitting} style={{ padding: "12px 30px", background: submitting ? "#94a3b8" : "#38bdf8", color: "white", border: "none", borderRadius: "6px", fontWeight: "600", cursor: submitting ? "wait" : "pointer", boxShadow: "0 2px 4px rgba(56,189,248,0.3)" }}>
                            {submitting ? 'Saving...' : 'Save Product'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}