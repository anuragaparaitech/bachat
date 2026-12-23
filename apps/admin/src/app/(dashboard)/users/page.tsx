"use client";
import ResourceTable from "@/components/ResourceTable";
import { RESOURCES } from "@/lib/resources";

export default function UsersPage() {
  return <ResourceTable resource={RESOURCES.users} />;
}