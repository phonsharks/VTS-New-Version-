import { Metadata } from "next";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = {
  title: "Kayıt Ol",
  description: "Yeni bir hesap oluşturun.",
};

export default function SignUpPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Hesap Oluştur</h1>
        <p className="text-gray-500">Yeni bir hesap oluşturun</p>
      </div>
      <SignUpForm />
    </div>
  );
} 