import Link from "next/link";
import Logo from "@/components/layout/Logo";

const exploreLinks = [
  { href: "/technology", label: "Technologies" },
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/about", label: "About Us" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-slate-50/80 dark:border-slate-800/80 dark:bg-slate-950">
      <div className="mx-auto w-full max-w-6xl px-6 py-12 sm:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Learn the tech behind modern software. Explore the tools worth
              knowing, follow structured roadmaps, and build something real.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Explore
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; StartTech. All rights reserved.</p>
          <p>Built with Next.js and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
