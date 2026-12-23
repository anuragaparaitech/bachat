"use client";
import ResourceTable from "@/components/ResourceTable";
import { RESOURCES } from "@/lib/resources";

export default function AuditLogsPage() {
  return <ResourceTable resource={RESOURCES.auditLogs} />;
}