"use client";

/* Renders its children only when they come close to the viewport.
   Used for heavy, interactive homepage sections so phones don't have to
   build and animate them during the first load. */

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function LazyMount({ children, minHeight = 600, id }: { children: ReactNode; minHeight?: number; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || show) return;
    if (!("IntersectionObserver" in window)) return setShow(true);
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && setShow(true), { rootMargin: "800px 0px" });
    io.observe(el);
    // anchor links (e.g. /#try) should still land on the section
    if (id && location.hash === `#${id}`) setShow(true);
    return () => io.disconnect();
  }, [show, id]);
  return (
    <div ref={ref} id={show ? undefined : id} style={show ? undefined : { minHeight }}>
      {show ? children : null}
    </div>
  );
}
