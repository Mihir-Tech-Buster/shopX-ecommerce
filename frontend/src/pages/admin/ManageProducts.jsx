import { useState } from "react";
import { useProducts } from "../../context/ProductContext";

export default function ManageProducts() {
    const { products, loading, error, removeProduct, updateProduct } = useProducts();
    const [deletingId, setDeletingId] = useState(null);
    const [editingProduct, setEditingProduct] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [actionMessage, setActionMessage] = useState(null);

    const handleDelete = async (id, name) => {
        if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
            setDeletingId(id);
            setActionMessage(null);
            try {
                await removeProduct(id);
                setActionMessage({ type: 'success', text: `"${name}" deleted successfully!` });
            } catch (err) {
                setActionMessage({ type: 'error', text: err.response?.data?.message || 'Failed to delete product' });
            } finally {
                setDeletingId(null);
            }
        }
    };

    const handleEditStart = (product) => {
        setEditingProduct(product._id);
        setEditForm({
            name: product.name,
            price: product.price,
            category: product.category,
            brand: product.brand || '',
            stock: product.stock || 0,
            coverImage: product.coverImage || '',
            description: product.description || ''
        });
        setActionMessage(null);
    };

    const handleEditSave = async (id) => {
        try {
            await updateProduct(id, {
                ...editForm,
                price: Number(editForm.price),
                stock: Number(editForm.stock)
            });
            setEditingProduct(null);
            setActionMessage({ type: 'success', text: `"${editForm.name}" updated successfully!` });
        } catch (err) {
            setActionMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update product' });
        }
    };

    const handleEditCancel = () => {
        setEditingProduct(null);
        setEditForm({});
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
                <div style={{
                    width: '40px', height: '40px', border: '4px solid #e2e8f0',
                    borderTop: '4px solid #38bdf8', borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite'
                }} />
            </div>
        );
    }

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
                <h1 style={{ fontSize: "24px", color: "#1e293b", fontWeight: "600" }}>Manage Products</h1>
                <span style={{ fontSize: "14px", color: "#64748b", fontWeight: "500" }}>Total: {products.length} Products</span>
            </div>

            {actionMessage && (
                <div style={{ 
                    padding: "12px 16px", borderRadius: "6px", marginBottom: "20px", fontWeight: "500",
                    background: actionMessage.type === 'success' ? '#dcfce7' : '#fee2e2',
                    color: actionMessage.type === 'success' ? '#166534' : '#b91c1c'
                }}>
                    {actionMessage.type === 'success' ? '✅' : '⚠️'} {actionMessage.text}
                </div>
            )}

            {error && (
                <div style={{ padding: "12px 16px", borderRadius: "6px", marginBottom: "20px", background: '#fee2e2', color: '#b91c1c' }}>
                    ⚠️ {error}
                </div>
            )}
            
            <div style={{ background: "white", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ background: "#f8fafc", color: "#64748b", textAlign: "left", fontSize: "14px" }}>
                            <th style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>Image</th>
                            <th style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>Product Name</th>
                            <th style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>Category</th>
                            <th style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>Price</th>
                            <th style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>Stock</th>
                            <th style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p) => (
                            editingProduct === p._id ? (
                                <tr key={p._id} style={{ borderBottom: "1px solid #e2e8f0", background: "#f0f9ff" }}>
                                    <td style={{ padding: "12px 20px" }}>
                                        <img src={editForm.coverImage} alt={editForm.name} style={{ width: "40px", height: "40px", objectFit: "contain", borderRadius: "4px", background: "#f1f5f9", padding: "4px" }} />
                                    </td>
                                    <td style={{ padding: "12px 20px" }}>
                                        <input value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} style={{ padding: "6px 8px", border: "1px solid #cbd5e1", borderRadius: "4px", width: "100%", fontSize: "13px" }} />
                                    </td>
                                    <td style={{ padding: "12px 20px" }}>
                                        <select value={editForm.category} onChange={e => setEditForm({...editForm, category: e.target.value})} style={{ padding: "6px", border: "1px solid #cbd5e1", borderRadius: "4px", fontSize: "13px" }}>
                                            {['Mobiles', 'Electronics', 'Fashion', 'Sports', 'Food', 'Home', 'Beauty', 'Other'].map(c => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </select>
                                    </td>
                                    <td style={{ padding: "12px 20px" }}>
                                        <input type="number" value={editForm.price} onChange={e => setEditForm({...editForm, price: e.target.value})} style={{ padding: "6px 8px", border: "1px solid #cbd5e1", borderRadius: "4px", width: "80px", fontSize: "13px" }} />
                                    </td>
                                    <td style={{ padding: "12px 20px" }}>
                                        <input type="number" value={editForm.stock} onChange={e => setEditForm({...editForm, stock: e.target.value})} style={{ padding: "6px 8px", border: "1px solid #cbd5e1", borderRadius: "4px", width: "60px", fontSize: "13px" }} />
                                    </td>
                                    <td style={{ padding: "12px 20px", display: "flex", gap: "8px" }}>
                                        <button onClick={() => handleEditSave(p._id)} style={{ padding: "6px 12px", background: "#dcfce7", border: "none", borderRadius: "4px", color: "#166534", cursor: "pointer", fontWeight: "600", fontSize: "13px" }}>Save</button>
                                        <button onClick={handleEditCancel} style={{ padding: "6px 12px", background: "#f1f5f9", border: "1px solid #cbd5e1", borderRadius: "4px", color: "#475569", cursor: "pointer", fontWeight: "500", fontSize: "13px" }}>Cancel</button>
                                    </td>
                                </tr>
                            ) : (
                                <tr key={p._id} style={{ borderBottom: "1px solid #e2e8f0", transition: "background 0.2s" }} onMouseOver={e => e.currentTarget.style.background = "#f8fafc"} onMouseOut={e => e.currentTarget.style.background = "transparent"}>
                                    <td style={{ padding: "16px 20px" }}>
                                        <img src={p.coverImage || p.image} alt={p.name} style={{ width: "40px", height: "40px", objectFit: "contain", borderRadius: "4px", background: "#f1f5f9", padding: "4px" }} />
                                    </td>
                                    <td style={{ padding: "16px 20px", color: "#0f172a", fontWeight: "500" }}>{p.name}</td>
                                    <td style={{ padding: "16px 20px" }}>
                                        <span style={{ padding: "4px 10px", background: "#e0f2fe", color: "#0369a1", borderRadius: "20px", fontSize: "12px", fontWeight: "600" }}>{p.category}</span>
                                    </td>
                                    <td style={{ padding: "16px 20px", color: "#334155", fontWeight: "500" }}>₹{p.price.toLocaleString('en-IN')}</td>
                                    <td style={{ padding: "16px 20px", color: p.stock > 0 ? "#334155" : "#b91c1c", fontWeight: "500" }}>{p.stock ?? 'N/A'}</td>
                                    <td style={{ padding: "16px 20px", display: "flex", gap: "10px" }}>
                                        <button onClick={() => handleEditStart(p)} style={{ padding: "6px 12px", background: "white", border: "1px solid #cbd5e1", borderRadius: "4px", color: "#475569", cursor: "pointer", fontWeight: "500", fontSize: "13px" }}>Edit</button>
                                        <button 
                                            onClick={() => handleDelete(p._id, p.name)} 
                                            disabled={deletingId === p._id}
                                            style={{ padding: "6px 12px", background: deletingId === p._id ? "#f1f5f9" : "#fee2e2", border: "none", borderRadius: "4px", color: "#b91c1c", cursor: deletingId === p._id ? "wait" : "pointer", fontWeight: "600", fontSize: "13px" }}
                                        >
                                            {deletingId === p._id ? 'Deleting...' : 'Delete'}
                                        </button>
                                    </td>
                                </tr>
                            )
                        ))}
                        {products.length === 0 && (
                            <tr>
                                <td colSpan="6" style={{ padding: "30px", textAlign: "center", color: "#64748b" }}>No products available. Add your first product!</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}