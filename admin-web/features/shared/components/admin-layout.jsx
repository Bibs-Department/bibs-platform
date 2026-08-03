import Link from "next/link";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/orders", label: "Orders" },
  { href: "/conversations", label: "Conversations" },
  { href: "/handoffs", label: "Handoffs" },
  { href: "/products", label: "Products" }
];

export default function AdminLayout({ title, description, children }) {
  return (
    <div className="admin-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <span className="brand-kicker">Bibs</span>
          <strong>Admin Web</strong>
          <p>Internal operations workspace for orders, support, and catalog control.</p>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="content">
        <header className="page-header">
          <div>
            <p className="eyebrow">Admin Section</p>
            <h1>{title}</h1>
            <p className="page-description">{description}</p>
          </div>
          <div className="status-pill">Backend-ready foundation</div>
        </header>

        {children}
      </main>
    </div>
  );
}
