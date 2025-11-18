"use client";

import Image from "next/image";

export default function DashboardPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-4xl px-6">
        <div className="flex flex-col items-center">
          <div className="relative w-64 h-64 mb-8">
            <Image
              src="/futlogo.png"
              alt="FUT Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="text-left w-full max-w-2xl">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              FUT VTS Hoşgeldiniz!
            </h1>
            <p className="text-lg text-gray-600">
              Valorant Takım Sistemi performans takibi, 
              takım yönetinimi ve başarıları görüntülemesi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 