import { Link, useLocation } from "react-router-dom"

export default function AdminLayout({ children }) {
    const location = useLocation();

    const links = [
        { path: "/admin", label: "Dashboard", icon: "📊" },
        { path: "/admin/add", label: "Add Product", icon: "➕" },
        { path: "/admin/manage", label: "Manage Products", icon: "📦" },
        { path: "/admin/orders", label: "Orders", icon: "🛒" }
    ];

    return (
        <div style={{ display: "flex", background: "#f1f5f9", minHeight: "100vh" }}>

            {/* Sidebar */}
            <div style={{
                width: "250px",
                background: "#1e293b",
                color: "white",
                display: "flex",
                flexDirection: "column",
                boxShadow: "4px 0 10px rgba(0,0,0,0.1)",
                position: "fixed",
                height: "100vh"
            }}>
                <div style={{ padding: "20px", display: "flex", alignItems: "center", borderBottom: "1px solid #334155" }}>
                    <h2 style={{ fontSize: "22px", fontWeight: "600", letterSpacing: "1px" }}>ShopX Admin</h2>
                </div>

                <div style={{ flex: 1, padding: "20px 0", display: "flex", flexDirection: "column", gap: "5px" }}>
                    {links.map((link) => {
                        const isActive = location.pathname === link.path;
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                    padding: "12px 25px",
                                    color: isActive ? "#38bdf8" : "#94a3b8",
                                    background: isActive ? "#0f172a" : "transparent",
                                    borderLeft: isActive ? "4px solid #38bdf8" : "4px solid transparent",
                                    fontSize: "15px",
                                    fontWeight: "500",
                                    transition: "all 0.2s"
                                }}
                            >
                                <span>{link.icon}</span>
                                {link.label}
                            </Link>
                        );
                    })}
                </div>

                <div style={{ padding: "20px", borderTop: "1px solid #334155" }}>
                    <Link to="/" style={{ color: "#94a3b8", display: "flex", alignItems: "center", gap: "10px" }}>
                        <span>🏠</span> Back to Store
                    </Link>
                </div>
            </div>

            {/* Main Content Area */}
            <div style={{ flex: 1, marginLeft: "250px", display: "flex", flexDirection: "column" }}>
                <header style={{ background: "white", padding: "15px 30px", display: "flex", justifyContent: "flex-end", alignItems: "center", borderBottom: "1px solid #e2e8f0", height: "65px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                        <div style={{ width: "35px", height: "35px", background: "#38bdf8", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", color: "white", fontWeight: "bold" }}>A</div>
                        <span style={{ fontWeight: "500", color: "#334155" }}>Admin User</span>
                    </div>
                </header>

                <main style={{ padding: "30px", flex: 1, overflowY: "auto" }}>
                    {children}
                </main>
            </div>

        </div>
    )
}