import { useState, useEffect } from "react";
import { fetchDashboardStats } from "../../services/api";

export default function Dashboard() {
    const [statsData, setStatsData] = useState({
        totalRevenue: 0,
        totalOrders: 0,
        activeProducts: 0,
        totalCustomers: 0,
        recentOrders: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const res = await fetchDashboardStats();
                setStatsData(res.data.data);
            } catch (err) {
                console.log('Could not fetch dashboard stats:', err.response?.data?.message || err.message);
            } finally {
                setLoading(false);
            }
        };
        loadDashboard();
    }, []);

    const stats = [
        { title: "Total Revenue", value: `₹${statsData.totalRevenue.toLocaleString('en-IN')}`, color: "#3b82f6" },
        { title: "Total Orders", value: statsData.totalOrders.toLocaleString(), color: "#10b981" },
        { title: "Active Products", value: statsData.activeProducts.toLocaleString(), color: "#f59e0b" },
        { title: "Total Customers", value: statsData.totalCustomers.toLocaleString(), color: "#8b5cf6" }
    ];

    const recentOrders = statsData.recentOrders;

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
            <h1 style={{ fontSize: "24px", color: "#1e293b", marginBottom: "30px", fontWeight: "600" }}>Dashboard Overview</h1>
            
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginBottom: "40px" }}>
                {stats.map((stat, i) => (
                    <div key={i} style={{ background: "white", padding: "24px", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", borderLeft: `4px solid ${stat.color}` }}>
                        <div style={{ color: "#64748b", fontSize: "14px", fontWeight: "500", marginBottom: "8px" }}>{stat.title}</div>
                        <div style={{ fontSize: "28px", fontWeight: "700", color: "#0f172a" }}>{stat.value}</div>
                    </div>
                ))}
            </div>

            <div style={{ background: "white", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", padding: "24px" }}>
                <h2 style={{ fontSize: "18px", color: "#1e293b", marginBottom: "20px", fontWeight: "600" }}>Recent Orders</h2>
                {recentOrders.length === 0 ? (
                    <p style={{ color: "#64748b", padding: "20px 0" }}>No orders yet.</p>
                ) : (
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr style={{ background: "#f8fafc", color: "#64748b", textAlign: "left", fontSize: "14px" }}>
                                <th style={{ padding: "12px 16px", borderBottom: "1px solid #e2e8f0" }}>Order ID</th>
                                <th style={{ padding: "12px 16px", borderBottom: "1px solid #e2e8f0" }}>Customer</th>
                                <th style={{ padding: "12px 16px", borderBottom: "1px solid #e2e8f0" }}>Date</th>
                                <th style={{ padding: "12px 16px", borderBottom: "1px solid #e2e8f0" }}>Amount</th>
                                <th style={{ padding: "12px 16px", borderBottom: "1px solid #e2e8f0" }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map((order) => (
                                <tr key={order._id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                                    <td style={{ padding: "16px", color: "#0f172a", fontWeight: "500" }}>#{order._id.slice(-6).toUpperCase()}</td>
                                    <td style={{ padding: "16px", color: "#334155" }}>{order.user?.name || 'Unknown'}</td>
                                    <td style={{ padding: "16px", color: "#64748b" }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                                    <td style={{ padding: "16px", color: "#334155", fontWeight: "500" }}>₹{order.totalAmount.toLocaleString('en-IN')}</td>
                                    <td style={{ padding: "16px" }}>
                                        <span style={{ 
                                            padding: "4px 10px", 
                                            borderRadius: "20px", 
                                            fontSize: "12px", 
                                            fontWeight: "600",
                                            background: order.status === 'Delivered' ? "#dcfce7" : order.status === 'Processing' ? "#fef3c7" : order.status === 'Cancelled' ? "#fee2e2" : "#e0f2fe",
                                            color: order.status === 'Delivered' ? "#166534" : order.status === 'Processing' ? "#92400e" : order.status === 'Cancelled' ? "#b91c1c" : "#0369a1"
                                        }}>
                                            {order.status}
                                        </span>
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
