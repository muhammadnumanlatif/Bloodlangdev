import {ReactNode, useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PageTransitionShellProps {
  routeKey: string;
  children: ReactNode;
}

export function PageTransitionShell({routeKey, children}: PageTransitionShellProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      gsap.set(el, {opacity: 1, y: 0});
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {opacity: 0, y: 12},
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      const revealItems = el.querySelectorAll<HTMLElement>('[data-gsap-reveal]');
      if (revealItems.length > 0) {
        revealItems.forEach((item) => {
          gsap.fromTo(
            item,
            {opacity: 0, y: 16},
            {
              opacity: 1,
              y: 0,
              duration: 0.36,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });
      }
    }, el);

    return () => {
      ctx.revert();
    };
  }, [routeKey]);

  return (
    <div ref={containerRef} className="min-h-[60vh]">
      {children}
    </div>
  );
}
