import ProductsPage from "../features/products/products-page";
import { listProducts } from "../features/products/api";
import { requireAdminPage } from "../lib/api";

export default ProductsPage;

export async function getServerSideProps(context) {
  const auth = await requireAdminPage(context);

  if (auth.redirect) {
    return auth.redirect;
  }

  try {
    const response = await listProducts({ headers: auth.headers });

    return {
      props: {
        products: response.items || []
      }
    };
  } catch (error) {
    return {
      props: {
        products: []
      }
    };
  }
}
