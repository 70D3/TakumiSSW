'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    // 1. Client-side auth check
    if (typeof window !== 'undefined' && (!document.cookie.includes('takumi_session=') || !document.cookie.includes('admin'))) {
      router.replace('/login');
      return;
    }

    // 2. Disable BFCache restoration (force reload if restored from cache)
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        window.location.reload();
      }
    };

    // 3. Popstate trap (prevent back navigation to login page)
    window.history.pushState(null, '', window.location.href);
    const handlePopState = () => {
      if (!document.cookie.includes('takumi_session=')) {
        router.replace('/login');
      } else {
        window.history.pushState(null, '', window.location.href);
      }
    };

    window.addEventListener('pageshow', handlePageShow);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('pageshow', handlePageShow);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [router]);

  return <>{children}</>;
}
