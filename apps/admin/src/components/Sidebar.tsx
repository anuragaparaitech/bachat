"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/services/auth";

const NAV = [
  { href: "/overview", label: "Overview" },
  { href: "/staff-permissions", label: "Staff & Permissions" },
  { href: "/kyc", label: "Seller KYC" },
  { href: "/listings", label: "Listings" },
  { href: "/users", label: "Users" },
  { href: "/orders", label: "Orders" },
  { href: "/audit-logs", label: "Audit Logs" },
    { href: "/categories", label: "Categories" },
      { href: "/inventory", label: "Inventory" },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside style={{ width: 240, background: "var(--green)", color: "#fff",
                    display: "flex", flexDirection: "column", padding: 16,
                    minHeight: "100vh" }}>
      <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 24 }}>
        BACHAT<span style={{ color: "var(--gold)" }}>.</span>
      </div>
      <nav style={{ display: "grid", gap: 6, flex: 1, alignContent: "start" }}>
        {NAV.map((n) => {
          const active = pathname.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href}
              style={{
                padding: "10px 12px", borderRadius: 10, textDecoration: "none",
                color: active ? "var(--green)" : "#fff",
                background: active ? "var(--gold)" : "transparent",
                fontWeight: active ? 700 : 500,
              }}>
              {n.label}
            </Link>
          );
        })}
      </nav>
      <button onClick={logout} className="btn" style={{ marginTop: 16 }}>
        Logout
      </button>
    </aside>
  );
}