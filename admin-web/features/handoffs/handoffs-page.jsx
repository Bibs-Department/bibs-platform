import AdminLayout from "../shared/components/admin-layout";
import SectionIntro from "../shared/components/section-intro";

export default function HandoffsPage({ handoffs }) {
  return (
    <AdminLayout
      title="Handoffs"
      description="Track unresolved customer cases that require human follow-up."
    >
      <SectionIntro
        title="Handoffs"
        description="This page will become the alert center for your father when the bot cannot safely continue."
      />

      <section className="data-list">
        {handoffs.length === 0 ? (
          <article className="panel">
            <h3>No handoffs yet</h3>
            <p>Unresolved AI cases will appear here for manual follow-up.</p>
          </article>
        ) : (
          handoffs.map((handoff) => (
            <article key={handoff._id} className="panel data-card">
              <div className="data-card-head">
                <div>
                  <p className="eyebrow">Handoff</p>
                  <h3>{handoff.customerId?.fullName || "Unknown customer"}</h3>
                </div>
                <span className={`status-chip status-${handoff.status}`}>{handoff.status}</span>
              </div>
              <p className="muted-line">
                reason: {handoff.reason} | priority: {handoff.priority}
              </p>
              <p className="data-preview">{handoff.summary || "No summary provided."}</p>
            </article>
          ))
        )}
      </section>
    </AdminLayout>
  );
}
