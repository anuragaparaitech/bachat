"use client";
import { useEffect, useState } from "react";
import { AdminUser, getStoredUser } from "@/services/auth";

export default function Topbar({ title }: { title?: string }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  useEffect(() => setUser(getStoredUser()), []);
  return (
    <header style={{ display: "flex", justifyContent: "space-between",
                     alignItems: "center", padding: "14px 24px",
                     background: "#fff", borderBottom: "1px solid #e6e2d3" }}>
      <h2 style={{ margin: 0, color: "var(--green)" }}>{title ?? "Admin"}</h2>
      <span style={{ color: "var(--muted)" }}>
        {user ? `${user.name} (${user.role})` : ""}
      </span>
    </header>
  );
}