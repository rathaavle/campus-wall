import Navbar from "../../components/layout/Navbar";
import ProfileAvatar from "../../components/profile/ProfileAvatar";
import { DEMO_AUTHOR } from "../../lib/mockData";
import { MapPin, GraduationCap, BookOpen } from "lucide-react";

export const metadata = {
  title: "My Profile — Campus Wall",
};

export default function ProfilePage() {
  return (
    <>
      <Navbar />
      <div className="max-w-[960px] mx-auto px-4 py-6 w-full">
        {/* Profile card */}
        <div className="bg-brand-panel border border-brand-border rounded-sm overflow-hidden">
          {/* Cover banner */}
          <div className="h-32 bg-gradient-to-r from-brand-primary to-brand-secondary" />

          {/* Avatar + name */}
          <div className="px-6 pb-6">
            <div className="flex items-end gap-4 -mt-10">
              <div className="ring-4 ring-brand-panel rounded-full">
                <ProfileAvatar
                  name={DEMO_AUTHOR.name}
                  size="lg"
                  imageSrc="/profile.png"
                />
              </div>
              <div className="pb-1">
                <h1 className="text-xl font-bold text-brand-text leading-tight">
                  {DEMO_AUTHOR.name}
                </h1>
                <p className="text-sm text-brand-muted">{DEMO_AUTHOR.role}</p>
              </div>
            </div>

            {/* Bio */}
            <p className="mt-4 text-sm text-brand-text">{DEMO_AUTHOR.bio}</p>

            {/* Info grid */}
            <ul className="mt-4 flex flex-col gap-2">
              <li className="flex items-center gap-2 text-sm text-brand-muted">
                <GraduationCap size={15} className="text-brand-primary shrink-0" />
                <span>{DEMO_AUTHOR.university}</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-brand-muted">
                <MapPin size={15} className="text-brand-primary shrink-0" />
                <span>{DEMO_AUTHOR.location}</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-brand-muted">
                <BookOpen size={15} className="text-brand-primary shrink-0" />
                <span>Computer Science</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-4 grid grid-cols-3 gap-4">
          {[
            { label: "Posts", value: "24" },
            { label: "Friends", value: "138" },
            { label: "Photos", value: "52" },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="bg-brand-panel border border-brand-border rounded-sm p-4 text-center"
            >
              <p className="text-2xl font-bold text-brand-primary">{value}</p>
              <p className="text-xs text-brand-muted mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* About section */}
        <div className="mt-4 bg-brand-panel border border-brand-border rounded-sm p-5">
          <h2 className="text-sm font-bold text-brand-text mb-3">About</h2>
          <p className="text-sm text-brand-muted leading-relaxed">
            {DEMO_AUTHOR.bio} Currently in my final year studying Computer
            Science at {DEMO_AUTHOR.university}. I love algorithms, coffee, and
            meeting new people on campus!
          </p>
        </div>
      </div>
    </>
  );
}
