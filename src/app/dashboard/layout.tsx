"use client";

import ClientLayout from "@/components/client-layout";
import Providers from "@/components/providers";
import AuthCheck from "@/components/auth/AuthCheck";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Providers>
      <AuthCheck>
        <ClientLayout>{children}</ClientLayout>
      </AuthCheck>
    </Providers>
  );
}
  