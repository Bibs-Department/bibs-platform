const crypto = require("crypto");

const { AppError } = require("../../../shared/errors/app-error");

const COOKIE_NAME = "bibs_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12;

function getAdminConfig() {
  return {
    username: process.env.ADMIN_USERNAME || "",
    password: process.env.ADMIN_PASSWORD || "",
    sessionSecret: process.env.ADMIN_SESSION_SECRET || ""
  };
}

function isAuthConfigured() {
  const config = getAdminConfig();
  return Boolean(config.username && config.password && config.sessionSecret);
}

function signPayload(payload) {
  const { sessionSecret } = getAdminConfig();

  if (!sessionSecret) {
    throw new AppError("Admin auth is not configured", 500);
  }

  return crypto.createHmac("sha256", sessionSecret).update(payload).digest("hex");
}

function encodeSession(session) {
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  const signature = signPayload(payload);
  return `${payload}.${signature}`;
}

function decodeSession(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) {
    return null;
  }

  const [payload, signature] = token.split(".");
  const expectedSignature = signPayload(payload);

  if (!payload || !signature || signature.length !== expectedSignature.length) {
    return null;
  }

  try {
    const signatureBuffer = Buffer.from(signature, "hex");
    const expectedSignatureBuffer = Buffer.from(expectedSignature, "hex");

    if (
      signatureBuffer.length !== expectedSignatureBuffer.length ||
      !crypto.timingSafeEqual(signatureBuffer, expectedSignatureBuffer)
    ) {
      return null;
    }

    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));

    if (!session.expiresAt || Date.now() > Number(session.expiresAt)) {
      return null;
    }

    return session;
  } catch (error) {
    return null;
  }
}

function parseCookies(cookieHeader = "") {
  return String(cookieHeader)
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean)
    .reduce((cookies, item) => {
      const separatorIndex = item.indexOf("=");

      if (separatorIndex === -1) {
        return cookies;
      }

      const key = item.slice(0, separatorIndex);
      const value = item.slice(separatorIndex + 1);
      cookies[key] = decodeURIComponent(value);
      return cookies;
    }, {});
}

function getCookieOptions() {
  const isProduction = process.env.NODE_ENV === "production";

  return [
    "HttpOnly",
    "Path=/",
    "SameSite=Lax",
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
    isProduction ? "Secure" : ""
  ]
    .filter(Boolean)
    .join("; ");
}

function createAdminSession(username) {
  return encodeSession({
    role: "admin",
    username,
    issuedAt: Date.now(),
    expiresAt: Date.now() + SESSION_TTL_MS
  });
}

function validateAdminCredentials(payload = {}) {
  const config = getAdminConfig();

  if (!isAuthConfigured()) {
    throw new AppError("Admin auth is not configured", 500);
  }

  const username = payload.username ? String(payload.username).trim() : "";
  const password = payload.password ? String(payload.password) : "";

  if (username !== config.username || password !== config.password) {
    throw new AppError("Invalid admin credentials", 401);
  }

  return {
    username,
    role: "admin"
  };
}

function readAdminSession(req) {
  const cookies = parseCookies(req.headers.cookie || "");
  return decodeSession(cookies[COOKIE_NAME]);
}

function setAdminSessionCookie(res, token) {
  res.setHeader("Set-Cookie", `${COOKIE_NAME}=${encodeURIComponent(token)}; ${getCookieOptions()}`);
}

function clearAdminSessionCookie(res) {
  res.setHeader("Set-Cookie", `${COOKIE_NAME}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0`);
}

module.exports = {
  clearAdminSessionCookie,
  createAdminSession,
  isAuthConfigured,
  readAdminSession,
  setAdminSessionCookie,
  validateAdminCredentials
};
