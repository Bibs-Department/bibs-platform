import { useRouter } from "next/router";
import { useState } from "react";

import { useAdminLogin } from "./hooks";

export default function LoginPage() {
  const router = useRouter();
  const { login, status } = useAdminLogin();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    try {
      await login({
        username,
        password
      });

      router.replace(typeof router.query.next === "string" ? router.query.next : "/");
    } catch (error) {
      setErrorMessage("Login failed. Check the admin username and password.");
    }
  }

  return (
    <main className="login-shell">
      <section className="login-panel">
        <div className="login-brand">
          <p className="eyebrow">Bibs Admin</p>
          <h1>Sign in</h1>
          <p>Use the admin credentials configured on the backend.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            <span>Username</span>
            <input
              autoComplete="username"
              name="username"
              onChange={(event) => setUsername(event.target.value)}
              required
              type="text"
              value={username}
            />
          </label>

          <label>
            <span>Password</span>
            <input
              autoComplete="current-password"
              name="password"
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </label>

          {errorMessage ? <p className="form-error">{errorMessage}</p> : null}

          <button className="primary-button" disabled={status === "submitting"} type="submit">
            {status === "submitting" ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </section>
    </main>
  );
}
