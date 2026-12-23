"use client";
import ResourceTable from "@/components/ResourceTable";
import { RESOURCES } from "@/lib/resources";

export default function OrdersPage() {
  return <ResourceTable resource={RESOURCES.orders} />;
}