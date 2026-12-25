import Link from "next/link";
import { DEMO_AUTHOR } from "../../lib/mockData";
import ProfileAvatar from "./ProfileAvatar";

const NAV_LINKS = [
  { label: "Wall", href: "/wall" },
  { label: "Info", href: "/profile" },
  { label: "Photos", href: "/profile#photos" },
] as const;

export default function ProfileSidebar() {
  return (
    <aside className="bg-brand-panel border border-brand-border rounded-sm">
      {/* Avatar + name block */}
      <div className="flex flex-col items-center gap-2 p-4 border-b border-brand-border">
        <ProfileAvatar
          name={DEMO_AUTHOR.name}
          size="lg"
          imageSrc="/profile.png"
        />
        <div className="text-center">
          <p className="font-bold text-sm text-brand-text leading-tight">
            {DEMO_AUTHOR.name}
          </p>
          <p className="text-xs text-brand-muted">{DEMO_AUTHOR.role}</p>
        </div>
      </div>

      {/* Profile details */}
      <ul className="p-4 space-y-1 text-xs text-brand-text border-b border-brand-border">
        <li>
          <span className="font-bold">University:</span>{" "}
          <span className="text-brand-muted">{DEMO_AUTHOR.university}</span>
        </li>
        <li>
          <span className="font-bold">Location:</span>{" "}
          <span className="text-brand-muted">{DEMO_AUTHOR.location}</span>
        </li>
        <li className="pt-1 text-brand-muted leading-snug">
          {DEMO_AUTHOR.bio}
        </li>
      </ul>

      {/* Sidebar nav links */}
      <nav aria-label="Profile navigation">
        <ul>
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <Link
                href={href}
                className="block px-4 py-2 text-xs font-bold text-brand-link hover:underline focus:outline-none focus:ring-2 focus:ring-brand-primary border-b border-brand-border last:border-b-0"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
