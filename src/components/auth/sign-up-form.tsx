"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import RiotLoginButton from '@/components/auth/RiotLoginButton';

const signUpSchema = z.object({
  email: z.string().email('Geçerli bir email adresi giriniz'),
  password: z.string().min(6, 'Şifre en az 6 karakter olmalıdır'),
});

type SignUpValues = z.infer<typeof signUpSchema>;

export function SignUpForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema)
  });

  const onSubmit = async (data: SignUpValues) => {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Kayıt işlemi başarısız oldu');
      }

      // Başarılı kayıt sonrası sign-in sayfasına yönlendir
      router.push('/auth/sign-in');
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Kayıt işlemi sırasında bir hata oluştu. Lütfen tekrar deneyin.');
      }
    }
  };

  return (
    <Card className="w-[400px]">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Hesap Oluştur</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Input
              {...register('email')}
              type="email"
              placeholder="Email"
              className="w-full"
            />
            {errors.email && (
              <span className="text-sm text-red-500">
                {errors.email.message}
              </span>
            )}
          </div>
          
          <div className="space-y-2">
            <Input
              {...register('password')}
              type="password"
              placeholder="Şifre"
              className="w-full"
            />
            {errors.password && (
              <span className="text-sm text-red-500">
                {errors.password.message}
              </span>
            )}
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Hesap Oluşturuluyor...' : 'Hesap Oluştur'}
          </Button>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">veya</span>
          </div>
        </div>

        {/* Riot Login Button */}
        <div className="space-y-3">
          <RiotLoginButton 
            className="w-full"
            variant="outline"
          />
          <p className="text-xs text-gray-500 text-center">
            Riot hesabınızla hızlıca kayıt olun ve Valorant verilerinize erişim sağlayın
          </p>
        </div>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-sm text-gray-500">
          Zaten hesabınız var mı?{' '}
          <Link href="/auth/sign-in" className="text-blue-500 hover:underline">
            Giriş Yap
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
} 