import AdminLayout from "../shared/components/admin-layout";
import SectionIntro from "../shared/components/section-intro";

export default function OrdersPage({ orders }) {
  return (
    <AdminLayout title="Orders" description="Review manual order requests before Yango delivery.">
      <SectionIntro
        title="Orders"
        description="This page will show new, contacted, confirmed, and delivered order requests from Instagram and the website."
      />

      <section className="data-list">
        {orders.length === 0 ? (
          <article className="panel">
            <h3>No orders yet</h3>
            <p>New Instagram and website order requests will appear here.</p>
          </article>
        ) : (
          orders.map((order) => (
            <article key={order._id} className="panel data-card">
              <div className="data-card-head">
                <div>
                  <p className="eyebrow">Order</p>
                  <h3>{order.customerId?.fullName || "Unknown customer"}</h3>
                </div>
                <span className={`status-chip status-${order.status}`}>{order.status}</span>
              </div>
              <p className="muted-line">
                {order.source} | {order.deliveryMethod} | {order.currency} {order.subtotal}
              </p>
              <p className="muted-line">
                {order.deliveryAddress?.city} {order.deliveryAddress?.district}
              </p>
              <ul>
                {order.items.map((item) => (
                  <li key={`${order._id}-${item.slug}`}>
                    {item.name} x{item.quantity}
                  </li>
                ))}
              </ul>
            </article>
          ))
        )}
      </section>
    </AdminLayout>
  );
}
