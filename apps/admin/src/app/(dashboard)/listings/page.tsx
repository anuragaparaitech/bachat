"use client";
import ResourceTable from "@/components/ResourceTable";
import { RESOURCES } from "@/lib/resources";

export default function ListingsPage() {
  return <ResourceTable resource={RESOURCES.listings} />;
}