import { Suspense } from "react";
import Navbar from "../../components/layout/Navbar";
import SearchResults from "../../components/wall/SearchResults";

export const metadata = {
  title: "Search — Campus Wall",
};

export default function SearchPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-[960px] mx-auto px-4 py-4 w-full">
        <Suspense
          fallback={
            <div className="bg-brand-panel border border-brand-border rounded-sm p-4 text-sm text-brand-muted">
              Loading…
            </div>
          }
        >
          <SearchResults />
        </Suspense>
      </div>
    </>
  );
}
