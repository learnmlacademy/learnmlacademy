import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';

type ChartProps = { children: (parts: typeof import('./chartParts')) => ReactNode };

const Chart = lazy(async () => {
  const parts = await import('./chartParts');
  return { default: ({ children }: ChartProps) => children(parts) };
});

// The lesson supplies a fixed-height slot, title and explanation in static HTML.
// Load only the interactive plot when the reader approaches it.
export function DeferredChart({ children }: ChartProps) {
  const slot = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!slot.current || !('IntersectionObserver' in window)) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setReady(true);
        observer.disconnect();
      }
    }, { rootMargin: '600px' });
    observer.observe(slot.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={slot} className="h-full w-full min-w-0" data-deferred-chart>
      {ready && <Suspense fallback={null}><Chart>{children}</Chart></Suspense>}
    </div>
  );
}
