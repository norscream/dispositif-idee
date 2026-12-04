
import { lazy, Suspense } from "react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/home/Hero";
import Actions from "@/components/home/Actions";
import News from "@/components/home/News";

// Lazy load components that are not immediately visible
const Team = lazy(() => import("@/components/home/Team"));
const Resources = lazy(() => import("@/components/home/Resources"));
const Formation = lazy(() => import("@/components/home/Formation"));
const FAQ = lazy(() => import("@/components/home/FAQ"));

// Loading fallback component
const LoadingFallback = () => (
  <div className="w-full py-16 flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
  </div>
);

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <Hero />
      <Actions />
      <Suspense fallback={<LoadingFallback />}>
        <Resources />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <Formation />
      </Suspense>
      <News />
      <Suspense fallback={<LoadingFallback />}>
        <Team />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <FAQ />
      </Suspense>
    </div>
  );
}
