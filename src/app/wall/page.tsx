import { Suspense } from "react";
import Navbar from "../../components/layout/Navbar";
import MainLayout from "../../components/layout/MainLayout";
import ProfileSidebar from "../../components/profile/ProfileSidebar";
import WallSection from "../../components/wall/WallSection";

export const metadata = {
  title: "My Wall — Campus Wall",
};

export default function WallPage() {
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
