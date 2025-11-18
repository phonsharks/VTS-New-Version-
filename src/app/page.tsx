"use client";

import dynamic from 'next/dynamic';


const SignInForm = dynamic(() => import('@/components/SignInForm'), {
  ssr: false,
});

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <SignInForm />
    </div>
  );
}