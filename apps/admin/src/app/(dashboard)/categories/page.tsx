import { BACHAT_CATEGORIES } from "@bachat/shared";

export default function CategoriesPage() {
  const cell = { padding: 10, textAlign: "left" as const, borderBottom: "1px solid #e6e2d3" };
  return (
    <section>
      <h1 style={{ color: "var(--green)" }}>Categories</h1>
      <p>The 8 core material categories from the shared package (view only).</p>
      <div className="card" style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={cell}>Category</th>
              <th style={cell}>Accepted units</th>
              <th style={cell}>Batch check</th>
            </tr>
          </thead>
          <tbody>
            {BACHAT_CATEGORIES.map((c) => (
              <tr key={c.slug}>
                <td style={cell}>{c.name}</td>
                <td style={cell}>{c.units.join(", ")}</td>
                <td style={cell}>{c.requiresBatchCheck ? "Required" : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}