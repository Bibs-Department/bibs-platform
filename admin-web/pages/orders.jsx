import OrdersPage from "../features/orders/orders-page";
import { listOrders } from "../features/orders/api";
import { requireAdminPage } from "../lib/api";

export default OrdersPage;

export async function getServerSideProps(context) {
  const auth = await requireAdminPage(context);

  if (auth.redirect) {
    return auth.redirect;
  }

  try {
    const response = await listOrders({ headers: auth.headers });

    return {
      props: {
        orders: response.items || []
      }
    };
  } catch (error) {
    return {
      props: {
        orders: []
      }
    };
  }
}
