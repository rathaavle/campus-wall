import Navbar from "../components/layout/Navbar";
import MainLayout from "../components/layout/MainLayout";
import ProfileSidebar from "../components/profile/ProfileSidebar";
import WallSection from "../components/wall/WallSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <MainLayout sidebar={<ProfileSidebar />} wall={<WallSection />} />
    </>
  );
}
