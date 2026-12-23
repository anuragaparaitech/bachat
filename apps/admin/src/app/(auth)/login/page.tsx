"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/services/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.includes("@") || password.length < 6) {
      setError("Enter a valid email and a password of 6+ characters.");
      return;
    }
    setLoading(true);
    try {
      await login(email.trim(), password);
      router.replace("/staff-permissions");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center",
                   background: "var(--green)", padding: 16 }}>
      <form onSubmit={onSubmit} className="card"
            style={{ width: "100%", maxWidth: 400, display: "grid", gap: 14 }}>
        <h1 style={{ margin: 0, color: "var(--green)" }}>
          BACHAT <span style={{ color: "var(--gold)" }}>Admin</span>
        </h1>
        <p style={{ margin: 0, color: "var(--muted)" }}>Sign in to continue</p>

        <input className="input" type="email" placeholder="Email"
               value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Password"
               value={password} onChange={(e) => setPassword(e.target.value)} />

        {error && <div role="alert" style={{ color: "var(--danger)" }}>{error}</div>}

        <button className="btn" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </main>
  );
}