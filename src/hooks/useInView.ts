import { useEffect, useRef, useState, type RefObject } from "react";

export default function useInView(options: IntersectionObserverInit = { threshold: 0.15 }): [RefObject<HTMLDivElement>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      });
    }, options);

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, options]);

  return [ref, inView];
}
