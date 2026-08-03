import ConversationsPage from "../features/conversations/conversations-page";
import { listConversations } from "../features/conversations/api";
import { requireAdminPage } from "../lib/api";

export default ConversationsPage;

export async function getServerSideProps(context) {
  const auth = await requireAdminPage(context);

  if (auth.redirect) {
    return auth.redirect;
  }

  try {
    const response = await listConversations({ headers: auth.headers });

    return {
      props: {
        conversations: response.items || []
      }
    };
  } catch (error) {
    return {
      props: {
        conversations: []
      }
    };
  }
}
