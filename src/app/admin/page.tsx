import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin-dashboard";

export const metadata: Metadata = {
  title: "Quản lý lời chúc",
  robots: { index: false, follow: false },
};

export default function Admin() {
  return <AdminDashboard />;
}
