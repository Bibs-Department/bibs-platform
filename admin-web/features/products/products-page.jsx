import AdminLayout from "../shared/components/admin-layout";
import SectionIntro from "../shared/components/section-intro";

export default function ProductsPage({ products }) {
  return (
    <AdminLayout title="Products" description="Manage the catalog used by both website and AI.">
      <SectionIntro
        title="Products"
        description="This page will manage the same product data that powers the website and Instagram answers."
      />

      <section className="data-list">
        {products.length === 0 ? (
          <article className="panel">
            <h3>No products found</h3>
            <p>Catalog items will appear here after product creation or seeding.</p>
          </article>
        ) : (
          products.map((product) => (
            <article key={product._id} className="panel data-card">
              <div className="data-card-head">
                <div>
                  <p className="eyebrow">Product</p>
                  <h3>{product.name}</h3>
                </div>
                <span className={`status-chip status-${product.stockStatus}`}>
                  {product.stockStatus}
                </span>
              </div>
              <p className="muted-line">
                {product.brand} | {product.category} | {product.currency} {product.price}
              </p>
              <p className="muted-line">family: {product.productFamily || "-"}</p>
              <p className="data-preview">{product.description}</p>
            </article>
          ))
        )}
      </section>
    </AdminLayout>
  );
}
