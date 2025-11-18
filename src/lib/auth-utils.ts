import { signOut } from 'next-auth/react';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

export const handleLogout = async (router: AppRouterInstance) => {
  try {
    await signOut({ redirect: false });
    router.push('/auth/sign-in');
  } catch (error) {
    console.error('Çıkış yapılırken hata oluştu:', error);
    // Hata durumunda da sign-in sayfasına yönlendir
    router.push('/auth/sign-in');
  }
}; 