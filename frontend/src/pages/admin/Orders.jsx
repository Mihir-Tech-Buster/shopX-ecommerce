import { useState, useEffect } from "react";
import { fetchAllOrders, updateOrderStatus } from "../../services/api";

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [updatingId, setUpdatingId] = useState(null);

    const loadOrders = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await fetchAllOrders();
            setOrders(res.data.data.orders);
        } catch (err) {
            console.error('Failed to fetch orders:', err);
            setError(err.response?.data?.message || 'Failed to load orders');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadOrders();
    }, []);

    const handleStatusUpdate = async (id, newStatus) => {
        setUpdatingId(id);
        try {
            const res = await updateOrderStatus(id, newStatus);
            // Update order in local state
            setOrders(orders.map(order => 
                order._id === id ? res.data.data.order : order
            ));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update status');
        } finally {
            setUpdatingId(null);
        }
    };

    const getStatusStyle = (status) => {
        switch(status) {
            case 'Delivered': return { bg: "#dcfce7", color: "#166534" };
            case 'Processing': return { bg: "#fef3c7", color: "#92400e" };
            case 'Shipped': return { bg: "#e0f2fe", color: "#0369a1" };
            case 'Cancelled': return { bg: "#fee2e2", color: "#b91c1c" };
            default: return { bg: "#f1f5f9", color: "#475569" };
        }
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
                <h1 style={{ fontSize: "24px", color: "#1e293b", fontWeight: "600" }}>Order Management</h1>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <span style={{ fontSize: "14px", color: "#64748b" }}>Total: {orders.length} orders</span>
                    <button onClick={loadOrders} style={{ padding: "8px 16px", background: "white", border: "1px solid #cbd5e1", borderRadius: "4px", color: "#475569", cursor: "pointer", fontWeight: "500" }}>🔄 Refresh</button>
                </div>
            </div>

            {error && (
                <div style={{ padding: "12px 16px", borderRadius: "6px", marginBottom: "20px", background: '#fee2e2', color: '#b91c1c' }}>
                    ⚠️ {error}
                </div>
            )}
            
            <div style={{ background: "white", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", overflow: "hidden" }}>
                {orders.length === 0 ? (
                    <div style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
                        <div style={{ fontSize: "40px", marginBottom: "10px" }}>📭</div>
                        No orders yet. Orders will appear here when customers place them.
                    </div>
                ) : (
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr style={{ background: "#f8fafc", color: "#64748b", textAlign: "left", fontSize: "14px" }}>
                                <th style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>Order ID</th>
                                <th style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>Customer</th>
                                <th style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>Items</th>
                                <th style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>Date</th>
                                <th style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>Total</th>
                                <th style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>Status</th>
                                <th style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order._id} style={{ borderBottom: "1px solid #e2e8f0", transition: "background 0.2s" }} onMouseOver={e => e.currentTarget.style.background = "#f8fafc"} onMouseOut={e => e.currentTarget.style.background = "transparent"}>
                                    <td style={{ padding: "16px 20px", color: "#38bdf8", fontWeight: "600", fontSize: "14px" }}>#{order._id.slice(-6).toUpperCase()}</td>
                                    <td style={{ padding: "16px 20px", color: "#0f172a", fontWeight: "500" }}>{order.user?.name || 'Unknown'}</td>
                                    <td style={{ padding: "16px 20px", color: "#475569", fontSize: "13px", maxWidth: "200px" }}>
                                        <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                            {order.items.map(item => item.name).join(', ')}
                                        </div>
                                    </td>
                                    <td style={{ padding: "16px 20px", color: "#64748b", fontSize: "14px" }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                                    <td style={{ padding: "16px 20px", color: "#334155", fontWeight: "600" }}>₹{order.totalAmount.toLocaleString('en-IN')}</td>
                                    <td style={{ padding: "16px 20px" }}>
                                        <span style={{ 
                                            padding: "4px 10px", 
                                            borderRadius: "20px", 
                                            fontSize: "12px", 
                                            fontWeight: "600",
                                            background: getStatusStyle(order.status).bg,
                                            color: getStatusStyle(order.status).color
                                        }}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: "16px 20px" }}>
                                        <select 
                                            value={order.status}
                                            disabled={updatingId === order._id}
                                            onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                                            style={{ padding: "6px", border: "1px solid #cbd5e1", borderRadius: "4px", fontSize: "13px", color: "#475569", outline: "none", cursor: updatingId === order._id ? "wait" : "pointer" }}
                                        >
                                            <option value="Processing">Processing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
