interface MainLayoutProps {
  sidebar: React.ReactNode;
  wall: React.ReactNode;
}

export default function MainLayout({ sidebar, wall }: MainLayoutProps) {
  return (
    <div className="max-w-[960px] mx-auto px-4 py-4 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-4">
        <aside>{sidebar}</aside>
        <main>{wall}</main>
      </div>
    </div>
  );
}
