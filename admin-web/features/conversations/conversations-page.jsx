import AdminLayout from "../shared/components/admin-layout";
import SectionIntro from "../shared/components/section-intro";

export default function ConversationsPage({ conversations }) {
  return (
    <AdminLayout
      title="Conversations"
      description="Inspect Instagram DM memory, handoffs, and buy-intent signals."
    >
      <SectionIntro
        title="Conversations"
        description="This page helps your father or admin review customer messages, see which conversations need a human, and recognize when a customer is ready to buy."
      />

      <section className="data-list">
        {conversations.length === 0 ? (
          <article className="panel">
            <h3>No conversations yet</h3>
            <p>Instagram DM history will appear here after webhook processing.</p>
          </article>
        ) : (
          conversations.map((conversation) => {
            const latestMessage = conversation.messages?.[conversation.messages.length - 1];
            const buyIntentActive =
              conversation.buyIntentStatus && conversation.buyIntentStatus !== "none";
            const buyIntentLabel = buyIntentActive
              ? conversation.buyIntentStatus.replaceAll("_", " ")
              : "none";

            return (
              <article key={conversation._id} className="panel data-card">
                <div className="data-card-head">
                  <div>
                    <p className="eyebrow">Conversation</p>
                    <h3>{conversation.customerId?.fullName || conversation.instagramThreadId}</h3>
                  </div>
                  <span className={`status-chip status-${conversation.status}`}>
                    {conversation.status}
                  </span>
                </div>
                <p className="muted-line">@{conversation.customerId?.instagramUsername || "-"}</p>
                <p className="data-preview">{latestMessage?.text || "No text message yet."}</p>
                <div className="meta-row">
                  <span
                    className={`status-chip ${
                      conversation.needsHandoff ? "status-waiting_human" : "status-none"
                    }`}
                  >
                    handoff: {conversation.needsHandoff ? "yes" : "no"}
                  </span>
                  <span
                    className={`status-chip ${
                      buyIntentActive ? `status-${conversation.buyIntentStatus}` : "status-none"
                    }`}
                  >
                    buy intent: {buyIntentLabel}
                  </span>
                </div>
                {conversation.buyIntentSummary ? (
                  <div className="signal-panel">
                    <p className="signal-title">Buy intent summary</p>
                    <p className="signal-copy">{conversation.buyIntentSummary}</p>
                  </div>
                ) : null}
                {conversation.fatherNotifiedAt ? (
                  <p className="muted-line">
                    father notified: {new Date(conversation.fatherNotifiedAt).toLocaleString()}
                  </p>
                ) : null}
              </article>
            );
          })
        )}
      </section>
    </AdminLayout>
  );
}
