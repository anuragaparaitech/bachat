"use client";
import ResourceTable from "@/components/ResourceTable";
import { RESOURCES } from "@/lib/resources";

export default function InventoryPage() {
  return <ResourceTable resource={RESOURCES.inventory} />;
}