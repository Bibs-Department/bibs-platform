import { createJsonApiClient } from "../../shared/api/create-json-api-client";

const adminApiBaseUrl =
  process.env.NEXT_PUBLIC_ADMIN_API_URL ||
  process.env.ADMIN_API_URL ||
  "http://localhost:5000";

const adminApiClient = createJsonApiClient({
  getBaseUrl: getAdminApiBaseUrl
});

export function getAdminApiBaseUrl() {
  return adminApiBaseUrl;
}

export async function fetchAdminApi(path, options = {}) {
  return adminApiClient.request(path, options);
}

export function getServerCookieHeaders(context) {
  const cookie = context?.req?.headers?.cookie;

  return cookie
    ? {
        Cookie: cookie
      }
    : {};
}

export async function getCurrentAdmin(context) {
  try {
    const response = await fetchAdminApi("/api/auth/me", {
      headers: getServerCookieHeaders(context)
    });

    return response.user || null;
  } catch (error) {
    return null;
  }
}

export function redirectToLogin(destination = "/login") {
  return {
    redirect: {
      destination,
      permanent: false
    }
  };
}

export async function requireAdminPage(context) {
  const user = await getCurrentAdmin(context);

  if (!user) {
    const next = encodeURIComponent(context?.resolvedUrl || "/");

    return {
      user: null,
      redirect: redirectToLogin(`/login?next=${next}`)
    };
  }

  return {
    user,
    headers: getServerCookieHeaders(context)
  };
}

export async function fetchRequiredAdminApi(path, context) {
  try {
    return await fetchAdminApi(path, {
      headers: getServerCookieHeaders(context)
    });
  } catch (error) {
    if (error.status === 401) {
      return null;
    }

    throw new Error(`Admin API request failed for ${path}`);
  }
}
