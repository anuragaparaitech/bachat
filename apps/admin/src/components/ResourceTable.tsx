"use client";
import { useEffect, useState } from "react";
import { api, ApiError } from "@/services/api";
import type { Action, Resource, Row } from "@/lib/resources";

export default function ResourceTable({ resource }: { resource: Resource }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [isSample, setIsSample] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");

  useEffect(() => {
    api
      .get<Row[]>(resource.endpoint)
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Server did not return a list");
        setRows(data);
      })
      .catch((err) => {
        // Sample data only if the server is unreachable or the route is missing
        if (err instanceof TypeError || (err instanceof ApiError && err.status === 404)) {
          setRows(resource.sample);
          setIsSample(true);
        } else {
          setError(err.message);
        }
      })
      .finally(() => setLoading(false));
  }, [resource]);

  async function update(id: string, action: Action) {
    let reason = "";
    if (action.needsReason) {
      reason = window.prompt(`Reason to ${action.label.toLowerCase()}:`)?.trim() ?? "";
      if (!reason) return; // cancelled or left empty
    } else if (!window.confirm(`${action.label} this record?`)) {
      return;
    }
    setError("");
    setBusyId(id);
    try {
      if (!isSample) {
        await api.patch(`${resource.endpoint}/${id}${resource.updateSuffix ?? ""}`,
                        { status: action.next, reason });
      }
      setRows((old) => old.map((r) => (r.id === id ? { ...r, status: action.next } : r)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setBusyId("");
    }
  }

  const cell = { padding: 10, textAlign: "left" as const, borderBottom: "1px solid #e6e2d3" };

  return (
    <section style={{ padding: 24 }}>
      <h1 style={{ color: "var(--green)" }}>{resource.title}</h1>
      {isSample && <p role="status">Sample data: not connected to the server.</p>}
      {error && <p role="alert" style={{ color: "var(--danger)" }}>{error}</p>}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="card" style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {resource.columns.map((c) => <th key={c.key} style={cell}>{c.label}</th>)}
                {resource.actions.length > 0 && <th style={cell}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  {resource.columns.map((c) => <td key={c.key} style={cell}>{row[c.key]}</td>)}
                  {resource.actions.length > 0 && (
                    <td style={cell}>
                      {resource.actions.filter((a) => a.from.includes(row.status ?? "")).map((a) => (
                        <button key={a.label} className="btn" style={{ marginRight: 6 }}
                                disabled={busyId === row.id}
                                onClick={() => update(row.id, a)}>
                          {a.label}
                        </button>
                      ))}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && <p>No records found.</p>}
        </div>
      )}
    </section>
  );
}