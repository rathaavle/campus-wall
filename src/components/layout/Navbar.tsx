"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/profile", label: "My Profile" },
    { href: "/wall", label: "My Wall" },
  ];

  return (
    <header className="bg-brand-primary text-white w-full">
      <div className="max-w-[960px] mx-auto px-4 py-2 flex flex-wrap items-center gap-x-6 gap-y-2">
        {/* Logo */}
        <Link
          href="/"
          className="font-bold text-lg tracking-tight whitespace-nowrap text-white hover:opacity-90"
        >
          Campus Wall
        </Link>

        {/* Nav links */}
        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm list-none m-0 p-0">
            {navLinks.map(({ href, label }) => {
              const isActive = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`text-white hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded-sm ${
                      isActive ? "font-bold underline" : ""
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="ml-auto flex items-center gap-1"
          role="search"
        >
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search Campus Wall"
            placeholder="Search…"
            className="text-sm text-brand-text bg-white border border-brand-border rounded-sm px-2 py-1 w-40 focus:outline-none focus:ring-2 focus:ring-white"
          />
          <button
            type="submit"
            aria-label="Submit search"
            className="text-white hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-white rounded-sm p-1"
          >
            <Search size={16} aria-hidden="true" />
          </button>
        </form>
      </div>
    </header>
  );
}
