"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/layout/Logo";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/technology", label: "Technologies" },
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/about", label: "About Us" },
] as const;

function isActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function linkClassName(active: boolean): string {
  return cn(
    "block rounded-xl px-3 py-2 text-sm font-medium transition-colors sm:px-4",
    active
      ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white",
  );
}

function NavLinks() {
  return (
    <ul className="flex flex-wrap items-center gap-1">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={linkClassName(false)}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ActiveNavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex flex-wrap items-center gap-1">
      {links.map((link) => {
        const active = isActive(pathname, link.href);

        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={linkClassName(active)}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <nav className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3.5">
        <Logo />
        <Suspense fallback={<NavLinks />}>
          <ActiveNavLinks />
        </Suspense>
      </nav>
    </header>
  );
}
