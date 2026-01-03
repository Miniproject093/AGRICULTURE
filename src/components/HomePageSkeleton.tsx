import { Skeleton } from "@/components/ui/skeleton";

const HomePageSkeleton = () => {
  return (
    <div className="page-container animate-pulse">
      <div className="content-wrapper min-h-screen flex flex-col">
        {/* Header Skeleton */}
        <header className="py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Skeleton className="w-10 h-10 rounded-xl" />
              <Skeleton className="h-6 w-24" />
            </div>
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="h-4 w-20 hidden sm:block" />
              <Skeleton className="h-9 w-24" />
            </div>
          </div>
        </header>

        {/* Hero Section Skeleton */}
        <main className="flex-1 flex items-center py-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
            {/* Text Content Skeleton */}
            <div className="order-2 lg:order-1 text-center lg:text-left space-y-6">
              <div className="space-y-4">
                <Skeleton className="h-12 w-3/4 mx-auto lg:mx-0" />
                <Skeleton className="h-12 w-1/2 mx-auto lg:mx-0" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-6 w-full max-w-xl mx-auto lg:mx-0" />
                <Skeleton className="h-6 w-2/3 max-w-xl mx-auto lg:mx-0" />
              </div>
              <Skeleton className="h-14 w-40 mx-auto lg:mx-0 rounded-xl" />
            </div>

            {/* Image Skeleton */}
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-md lg:max-w-lg">
                <Skeleton className="aspect-square rounded-3xl" />
                <Skeleton className="absolute -top-4 -right-4 w-16 h-16 rounded-full" />
                <Skeleton className="absolute -bottom-4 -left-4 w-14 h-14 rounded-full" />
              </div>
            </div>
          </div>
        </main>

        {/* Features Skeleton */}
        <section className="py-12 border-t border-border">
          <div className="grid sm:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-card">
                <Skeleton className="w-12 h-12 rounded-lg shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePageSkeleton;
