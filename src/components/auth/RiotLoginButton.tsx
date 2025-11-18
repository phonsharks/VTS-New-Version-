"use client";

import { signIn } from "next-auth/react";
import Image from "next/image";
import { useState } from "react";

interface RiotLoginButtonProps {
  className?: string;
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children?: React.ReactNode;
}

export default function RiotLoginButton({
  className = "",
  variant = "default",
  size = "md",
  children
}: RiotLoginButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleRiotLogin = async () => {
    try {
      setIsLoading(true);
      await signIn("riot", { callbackUrl: "/dashboard" });
    } catch (error) {
      console.error("Riot login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const baseClasses = "inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background";

  const variantClasses = {
    default: "bg-red-600 text-white hover:bg-red-700",
    outline: "border border-red-600 text-red-600 hover:bg-red-50",
    ghost: "text-red-600 hover:bg-red-50"
  };

  const sizeClasses = {
    sm: "h-8 px-3 text-sm",
    md: "h-10 px-4 py-2",
    lg: "h-12 px-6 text-lg"
  };

  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  return (
    <button
      onClick={handleRiotLogin}
      disabled={isLoading}
      className={buttonClasses}
    >
      {isLoading ? (
        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
      ) : (
        <Image
          src="/futlogo.png"
          alt="Riot Games"
          width={20}
          height={20}
          className="object-contain"
        />
      )}
      {children || (isLoading ? "Giriş yapılıyor..." : "Riot ile Giriş Yap")}
    </button>
  );
} 