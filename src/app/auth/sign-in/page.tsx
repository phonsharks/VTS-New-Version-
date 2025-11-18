import { Metadata } from "next";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Giriş Yap",
  description: "Hesabınıza giriş yapın.",
};

export default function SignInPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Hoş Geldiniz</h1>
        <p className="text-gray-500">Hesabınıza giriş yapın</p>
      </div>
      <SignInForm />
    </div>
  );
} 