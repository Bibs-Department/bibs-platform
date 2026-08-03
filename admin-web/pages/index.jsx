import DashboardPage from "../features/dashboard/dashboard-page";
import { getDashboardSummary, getEmptyDashboardSummary } from "../features/dashboard/api";
import { requireAdminPage } from "../lib/api";

export default DashboardPage;

export async function getServerSideProps(context) {
  const auth = await requireAdminPage(context);

  if (auth.redirect) {
    return auth.redirect;
  }

  try {
    return {
      props: {
        summary: await getDashboardSummary({ headers: auth.headers })
      }
    };
  } catch (error) {
    return {
      props: {
        summary: getEmptyDashboardSummary()
      }
    };
  }
}
