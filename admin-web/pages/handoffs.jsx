import HandoffsPage from "../features/handoffs/handoffs-page";
import { listHandoffs } from "../features/handoffs/api";
import { requireAdminPage } from "../lib/api";

export default HandoffsPage;

export async function getServerSideProps(context) {
  const auth = await requireAdminPage(context);

  if (auth.redirect) {
    return auth.redirect;
  }

  try {
    const response = await listHandoffs({ headers: auth.headers });

    return {
      props: {
        handoffs: response.items || []
      }
    };
  } catch (error) {
    return {
      props: {
        handoffs: []
      }
    };
  }
}
