import DashboardCard from "./components/dashboard-card";
import AdminLayout from "../shared/components/admin-layout";

export default function DashboardPage({ summary }) {
  const dashboardCards = [
    {
      title: "Orders",
      value: String(summary.orders.total),
      description: "Track new Instagram and website order requests in one place.",
      href: "/orders"
    },
    {
      title: "Conversations",
      value: String(summary.conversations.total),
      description: "Review customer messages, AI replies, buy intent, and admin follow-up.",
      href: "/conversations"
    },
    {
      title: "Handoffs",
      value: String(summary.handoffs.total),
      description: "Manage unresolved cases that should go to your father.",
      href: "/handoffs"
    },
    {
      title: "Products",
      value: String(summary.products.total),
      description: "Keep product links, stock, and pricing aligned with the website.",
      href: "/products"
    }
  ];

  return (
    <AdminLayout
      title="Bibs Admin Dashboard"
      description="One control panel for products, order requests, conversations, and handoff cases."
    >
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Operations Center</p>
          <h1>Admin workspace for your father and your team</h1>
          <p className="hero-copy">
            This dashboard will become the place where new orders, Instagram conversations,
            and handoff alerts are reviewed quickly.
          </p>
        </div>
        <div className="hero-badge">
          <span>Current focus</span>
          <strong>Instagram-first support + manual delivery</strong>
        </div>
      </section>

      <section className="card-grid">
        {dashboardCards.map((card) => (
          <DashboardCard key={card.title} {...card} />
        ))}
      </section>

      <section className="info-strip">
        <div>
          <h2>Why this admin app matters</h2>
          <p>
            Your backend already stores products, customers, orders, conversations, and handoffs.
            This admin web is the human side of that system.
          </p>
        </div>
        <div className="mini-stats">
          <div>
            <span className="mini-label">Open handoffs</span>
            <strong>{summary.handoffs.open}</strong>
          </div>
          <div>
            <span className="mini-label">Waiting human</span>
            <strong>{summary.conversations.waitingHuman}</strong>
          </div>
          <div>
            <span className="mini-label">Buy intent</span>
            <strong>{summary.conversations.buyIntent}</strong>
          </div>
          <div>
            <span className="mini-label">Father notified</span>
            <strong>{summary.conversations.fatherNotified}</strong>
          </div>
          <div>
            <span className="mini-label">New orders</span>
            <strong>{summary.orders.newOrders}</strong>
          </div>
        </div>
      </section>
    </AdminLayout>
  );
}
