
"use client";

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import LogoutButton from "@/components/admin/LogoutButton";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClientComponentClient();
  const isLoginPage = pathname === '/admin/login';
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session && !isLoginPage) {
        // router.refresh();
        router.replace('/admin/login');
      } else {
        setLoading(false);
      }
    };
    checkSession();
  }, [pathname, isLoginPage, router, supabase]);

  useEffect(() => {
    if (!isLoginPage && !loading) {
      // Push a new history state to prevent back navigation
      window.history.pushState(null, '', window.location.href);

      const handlePopState = (event) => {
        // Prevent back navigation by redirecting to dashboard
        router.replace('/admin/dashboard');
      };

      window.addEventListener('popstate', handlePopState);

      return () => {
        window.removeEventListener('popstate', handlePopState);
      };
    }
  }, [isLoginPage, loading, router]);

  if (loading && !isLoginPage) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="">
      {!isLoginPage && (
        <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Admin Panel</h1>
          <LogoutButton />
        </header>
      )}
      <main>{children}</main>
    </div>
  );
}
