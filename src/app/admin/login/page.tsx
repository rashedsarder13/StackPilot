import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/AdminLoginForm";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="sp-container flex min-h-[70vh] items-center justify-center py-12">
      <div className="sp-panel w-full max-w-md rounded-2xl p-6 md:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-teal">StackPilot</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Admin login</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Enter the operator secret from <code>STACKPILOT_ADMIN_SECRET</code>.
        </p>
        <AdminLoginForm />
      </div>
    </div>
  );
}
