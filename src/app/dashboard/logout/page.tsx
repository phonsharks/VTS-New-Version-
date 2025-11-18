"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { handleLogout } from '../../../lib/auth-utils';

const Page = () => {
    const router = useRouter();

    useEffect(() => {
        handleLogout(router);
    }, [router]);

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-2xl font-bold mb-4">Çıkış Yapılıyor...</h1>
                <p className="text-gray-600">Lütfen bekleyiniz...</p>
            </div>
        </div>
    );
};

export default Page;