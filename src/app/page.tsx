import { Suspense } from "react";
import Navbar from "../components/layout/Navbar";
import MainLayout from "../components/layout/MainLayout";
import ProfileSidebar from "../components/profile/ProfileSidebar";
import WallSection from "../components/wall/WallSection";

// WallSection is a Client Component that calls new Date() during render
// (via formatTimestamp in PostCard). Wrapping it in <Suspense> tells Next.js
// to skip it during prerender and stream it in after hydration, which satisfies
// the Next.js 16 instant-navigation prerender guard.
export default function Home() {
  return (
    <>
      <Navbar />
      <MainLayout
        sidebar={<ProfileSidebar />}
        wall={
          <Suspense
            fallback={
              <div className="bg-brand-panel border border-brand-border rounded-sm p-4 text-sm text-brand-muted">
                Loading…
              </div>
            }
          >
            <WallSection />
          </Suspense>
        }
      />
    </>
  );
}
