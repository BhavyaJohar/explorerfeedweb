"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();
  const onExplore = pathname?.startsWith("/explore");

  return (
    <header className="sticky top-0 z-20 border-b border-[#E0E4EC] bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-4">
        <Link href="/" className="text-xl font-semibold text-[#003366]">
          Explorer Feed
        </Link>
        <nav className="flex items-center gap-3">
          <NavLink href="/" active={pathname === "/"}>
            Home
          </NavLink>
          <NavLink href="/explore" active={onExplore}>
            Explore
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

interface NavLinkProps {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}

function NavLink({ href, active, children }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003366] ${
        active
          ? "bg-[#E0ECFF] text-[#003366] shadow-sm"
          : "text-gray-600 hover:bg-gray-100 hover:text-[#003366]"
      }`}
    >
      {children}
    </Link>
  );
}
