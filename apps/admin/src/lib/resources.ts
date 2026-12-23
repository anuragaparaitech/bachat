// Endpoints follow docs/api-endpoints.md. Field names and PATCH bodies are
// not documented yet: confirm them with the backend developer.
export type Row = { id: string; status?: string } & Record<string, string | number | undefined>;

export type Action = {
  label: string;
  next: string;        // status shown after success
  from: string[];      // show the button only for these statuses
  needsReason?: boolean;
};

export type Resource = {
  title: string;
  endpoint: string;
  updateSuffix?: string;
  columns: { key: string; label: string }[];
  actions: Action[];
  sample: Row[];
};

export const RESOURCES = {
  kyc: {
    title: "Seller KYC Verification",
    endpoint: "/admin/verifications",
    columns: [
      { key: "seller", label: "Seller" },
      { key: "level", label: "Level" },
      { key: "document", label: "Document" },
      { key: "status", label: "Status" },
    ],
    actions: [
      { label: "Approve", next: "approved", from: ["pending"] },
      { label: "Reject", next: "rejected", from: ["pending"], needsReason: true },
    ],
    sample: [
      { id: "k1", seller: "Sample Seller A", level: 1, document: "GST certificate", status: "pending" },
      { id: "k2", seller: "Sample Seller B", level: 2, document: "Purchase invoice", status: "pending" },
    ],
  },
  listings: {
    title: "Listing Moderation",
    endpoint: "/admin/listings",
    updateSuffix: "/moderate",
    columns: [
      { key: "title", label: "Listing" },
      { key: "seller", label: "Seller" },
      { key: "price", label: "Price (Rs)" },
      { key: "status", label: "Status" },
    ],
    actions: [
      { label: "Approve", next: "active", from: ["pending"] },
      { label: "Reject", next: "rejected", from: ["pending"], needsReason: true },
      { label: "Remove", next: "removed", from: ["active"], needsReason: true },
    ],
    sample: [
      { id: "l1", title: "Marble tiles", seller: "Sample Seller A", price: 899, status: "pending" },
      { id: "l2", title: "Cement bags", seller: "Sample Seller B", price: 250, status: "pending" },
    ],
  },
  users: {
    title: "User Management",
    endpoint: "/admin/users",
    updateSuffix: "/status",
    columns: [
      { key: "name", label: "Name" },
      { key: "role", label: "Role" },
      { key: "status", label: "Status" },
    ],
    actions: [
      { label: "Block", next: "blocked", from: ["active"], needsReason: true },
      { label: "Activate", next: "active", from: ["blocked"] },
    ],
    sample: [
      { id: "u1", name: "Sample Buyer", role: "buyer", status: "active" },
      { id: "u2", name: "Sample Seller", role: "seller", status: "active" },
    ],
  },
  orders: {
    title: "Order Monitoring",
    endpoint: "/admin/orders",
    columns: [
      { key: "orderNumber", label: "Order" },
      { key: "total", label: "Total (Rs)" },
      { key: "status", label: "Status" },
    ],
    actions: [],
    sample: [{ id: "o1", orderNumber: "SAMPLE-001", total: 1498, status: "confirmed" }],
  },
  auditLogs: {
    title: "Audit Logs",
    endpoint: "/admin/audit-logs",
    columns: [
      { key: "time", label: "Time" },
      { key: "actor", label: "Staff member" },
      { key: "action", label: "Action" },
    ],
    actions: [],
    sample: [{ id: "a1", time: "Sample time", actor: "Sample Admin", action: "Approved a listing" }],
  },
  // view only. GET /admin/inventory is not in docs/api-endpoints.md yet
  inventory: {
    title: "Inventory",
    endpoint: "/admin/inventory",
    columns: [
      { key: "title", label: "Listing" },
      { key: "seller", label: "Seller" },
      { key: "availableQty", label: "Available" },
      { key: "reservedQty", label: "Reserved" },
      { key: "soldQty", label: "Sold" },
      { key: "unit", label: "Unit" },
    ],
    actions: [],
    sample: [
      { id: "i1", title: "Marble tiles", seller: "Sample Seller A", availableQty: 120, reservedQty: 20, soldQty: 60, unit: "sq_ft" },
      { id: "i2", title: "Cement bags", seller: "Sample Seller B", availableQty: 35, reservedQty: 0, soldQty: 15, unit: "bags" },
    ],
  },
} satisfies Record<string, Resource>;