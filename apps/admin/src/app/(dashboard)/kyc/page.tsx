"use client";
import ResourceTable from "@/components/ResourceTable";
import { RESOURCES } from "@/lib/resources";

export default function KycPage() {
  return <ResourceTable resource={RESOURCES.kyc} />;
}
