import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-brand-primary text-white w-full">
      <div className="max-w-[960px] mx-auto px-4 py-2 flex flex-wrap items-center gap-x-6 gap-y-2">
        {/* Logo */}
        <span className="font-bold text-lg tracking-tight whitespace-nowrap">
          Campus Wall
        </span>

        {/* Nav links */}
        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm list-none m-0 p-0">
            <li>
              <Link
                href="/"
                className="text-white hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded-sm"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/profile"
                className="text-white hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded-sm"
              >
                My Profile
              </Link>
            </li>
            <li>
              <Link
                href="/wall"
                className="text-white hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded-sm"
              >
                My Wall
              </Link>
            </li>
          </ul>
        </nav>

        {/* Search — visual only */}
        <div className="ml-auto">
          <input
            type="search"
            aria-label="Search Campus Wall"
            placeholder="Search…"
            className="text-sm text-brand-text bg-white border border-brand-border rounded-sm px-2 py-1 w-40 focus:outline-none focus:ring-2 focus:ring-white"
          />
        </div>
      </div>
    </header>
  );
}
