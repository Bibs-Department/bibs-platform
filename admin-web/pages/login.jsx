import LoginPage from "../features/auth/login-page";
import { getCurrentAdmin } from "../lib/api";

export default LoginPage;

export async function getServerSideProps(context) {
  const user = await getCurrentAdmin(context);

  if (user) {
    return {
      redirect: {
        destination: "/",
        permanent: false
      }
    };
  }

  return {
    props: {}
  };
}
