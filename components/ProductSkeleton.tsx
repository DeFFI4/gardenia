import { cn } from '@/lib/utils';

export function ProductSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('bg-cream border-[1.5px] border-ink/10 rounded-sketch overflow-hidden', className)}>
      <div className="aspect-square bg-linen animate-pulse" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-20 bg-paper-dark rounded-full animate-pulse" />
        <div className="h-5 w-3/4 bg-paper-dark rounded-full animate-pulse" />
        <div className="h-3 w-full bg-paper-dark rounded-full animate-pulse" />
        <div className="h-3 w-2/3 bg-paper-dark rounded-full animate-pulse" />
        <div className="pt-3 border-t border-ink/5 flex items-center justify-between">
          <div className="h-6 w-16 bg-paper-dark rounded-full animate-pulse" />
          <div className="h-9 w-9 bg-paper-dark rounded-sketch-sm animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function ProductSkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  );
}
