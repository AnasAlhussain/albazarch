import type { Metadata } from "next";
import { Document } from "@/components/Document";
export const metadata: Metadata = { icons: { icon: "/favicon.svg" } };
export default function EntryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Document lang="ar">{children}</Document>;
}
