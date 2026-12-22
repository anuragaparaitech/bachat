"use client";
import { useEffect, useState } from "react";
import { api } from "@/services/api";

type Role = "SUPER_ADMIN" | "ADMIN" | "MODERATOR" | "SUPPORT";
type Staff = { id: string; name: string; email: string; role: Role };

const ROLES: Role[] = ["SUPER_ADMIN", "ADMIN", "MODERATOR", "SUPPORT"];
const MODULES = ["Listings", "Users", "Orders", "KYC", "Staff"] as const;

// role -> modules it can access (static matrix for display)
const MATRIX: Record<Role, string[]> = {
  SUPER_ADMIN: [...MODULES],
  ADMIN: ["Listings", "Users", "Orders", "KYC"],
  MODERATOR: ["Listings", "KYC"],
  SUPPORT: ["Orders", "Users"],
};

const MOCK: Staff[] = [
  { id: "1", name: "Demo Admin", email: "admin@bachat.in", role: "SUPER_ADMIN" },
  { id: "2", name: "Demo Mod", email: "mod@bachat.in", role: "MODERATOR" },
];

export default function StaffPermissionsPage() {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get<Staff[]>("/staff")
      .then(setStaff)
      .catch(() => { setStaff(MOCK); setError("Using demo data (API not ready)."); })
      .finally(() => setLoading(false));
  }, []);

  async function changeRole(id: string, role: Role) {
    const prev = staff;
    setStaff((s) => s.map((x) => (x.id === id ? { ...x, role } : x)));
    try {
      await api.patch(`/staff/${id}/role`, { role });
    } catch (e) {
      setStaff(prev);
      setError(e instanceof Error ? e.message : "Update failed");
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ display: "grid", gap: 24 }}>
      {error && <div style={{ color: "var(--danger)" }}>{error}</div>}

      <section className="card">
        <h3 style={{ marginTop: 0 }}>Staff</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", color: "var(--muted)" }}>
              <th>Name</th><th>Email</th><th>Role</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((s) => (
              <tr key={s.id} style={{ borderTop: "1px solid #eee" }}>
                <td style={{ padding: 10 }}>{s.name}</td>
                <td>{s.email}</td>
                <td>
                  <select className="input" value={s.role} style={{ maxWidth: 200 }}
                    onChange={(e) => changeRole(s.id, e.target.value as Role)}>
                    {ROLES.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card" style={{ overflowX: "auto" }}>
        <h3 style={{ marginTop: 0 }}>Role permissions</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: 8 }}>Role</th>
              {MODULES.map((m) => <th key={m}>{m}</th>)}
            </tr>
          </thead>
          <tbody>
            {ROLES.map((r) => (
              <tr key={r} style={{ borderTop: "1px solid #eee", textAlign: "center" }}>
                <td style={{ textAlign: "left", padding: 8, fontWeight: 600 }}>{r}</td>
                {MODULES.map((m) => (
                  <td key={m} style={{ color: MATRIX[r].includes(m) ? "var(--green)" : "#ccc" }}>
                    {MATRIX[r].includes(m) ? "✔" : "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}