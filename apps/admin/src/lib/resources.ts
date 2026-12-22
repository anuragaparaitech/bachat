// NOTE: the endpoint paths are assumptions. Match them to services/api.
export type Row = { id: string } & Record<string, string | number>;
export type Action = { label: string; status: string };
export type Resource = {
  title: string;
  endpoint: string;
  columns: { key: string; label: string }[];
  actions: Action[];
  sample: Row[];
};

export const RESOURCES = {
  kyc: {
    title: "Seller KYC Verification",
    endpoint: "/admin/kyc",
    columns: [
      { key: "seller", label: "Seller" },
      { key: "document", label: "Document" },
      { key: "status", label: "Status" },
    ],
    actions: [
      { label: "Approve", status: "APPROVED" },
      { label: "Reject", status: "REJECTED" },
    ],
    sample: [
      { id: "k1", seller: "Sample Seller A", document: "GST certificate", status: "PENDING" },
      { id: "k2", seller: "Sample Seller B", document: "Business proof", status: "PENDING" },
    ],
  },
  listings: {
    title: "Listing Moderation",
    endpoint: "/admin/listings",
    columns: [
      { key: "title", label: "Listing" },
      { key: "seller", label: "Seller" },
      { key: "price", label: "Price (Rs)" },
      { key: "status", label: "Status" },
    ],
    actions: [
      { label: "Approve", status: "APPROVED" },
      { label: "Reject", status: "REJECTED" },
      { label: "Remove", status: "REMOVED" },
    ],
    sample: [
      { id: "l1", title: "Marble tiles", seller: "Sample Seller A", price: 899, status: "PENDING" },
      { id: "l2", title: "Cement bags", seller: "Sample Seller B", price: 250, status: "PENDING" },
    ],
  },
  users: {
    title: "User Management",
    endpoint: "/admin/users",
    columns: [
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "role", label: "Role" },
      { key: "status", label: "Status" },
    ],
    actions: [
      { label: "Block", status: "BLOCKED" },
      { label: "Activate", status: "ACTIVE" },
    ],
    sample: [
      { id: "u1", name: "Sample Buyer", email: "buyer@example.com", role: "BUYER", status: "ACTIVE" },
      { id: "u2", name: "Sample Seller", email: "seller@example.com", role: "SELLER", status: "ACTIVE" },
    ],
  },
  orders: {
    title: "Order Management",
    endpoint: "/admin/orders",
    columns: [
      { key: "orderNo", label: "Order" },
      { key: "buyer", label: "Buyer" },
      { key: "total", label: "Total (Rs)" },
      { key: "status", label: "Status" },
    ],
    actions: [
      { label: "Mark shipped", status: "SHIPPED" },
      { label: "Cancel", status: "CANCELLED" },
    ],
    sample: [
      { id: "o1", orderNo: "SAMPLE-001", buyer: "Sample Buyer", total: 1498, status: "PLACED" },
    ],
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
    sample: [
      { id: "a1", time: "Sample time", actor: "Sample Admin", action: "Approved a listing" },
    ],
  },
} satisfies Record<string, Resource>;