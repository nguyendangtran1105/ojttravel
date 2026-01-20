'use client';

import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { DEMO_USER, ROUTES } from '@/utils/constants';
import { Button } from '@/components/ui/Button';
import { clearAuthCookie } from '@/utils/auth';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    // Clear auth cookie and redirect to login
    clearAuthCookie();
    router.push('/login');
  };

  const isActive = (path) => pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-slate-800 bg-slate-950/70 backdrop-blur">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link href={ROUTES.HOME} className="text-white font-black tracking-wide hover:text-orange-400 transition">
          TRAVEL
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            href={ROUTES.HOME}
            className={`text-sm transition ${
              isActive(ROUTES.HOME) ? 'text-orange-400 font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            Home
          </Link>
          <Link
            href={ROUTES.BOOKING}
            className={`text-sm transition ${
              isActive(ROUTES.BOOKING) ? 'text-orange-400 font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            Booking
          </Link>
          <Link
            href={ROUTES.CONTACT}
            className={`text-sm transition ${
              isActive(ROUTES.CONTACT) ? 'text-orange-400 font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            Contact
          </Link>
          <span className="text-sm text-slate-200">|</span>
          <span className="text-sm text-slate-200">{DEMO_USER.email}</span>
          <Button size="sm" variant="ghost" onClick={handleLogout}>
            Log out
          </Button>
        </nav>
      </div>
    </header>
  );
}

