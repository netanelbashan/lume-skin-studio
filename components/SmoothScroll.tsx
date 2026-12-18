"use client";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Lenis על השעון של GSAP, כדי ש-ScrollTrigger והגלילה החלקה יזוזו יחד. כבוי בפחות תנועה. */
function Bridge() {
  const lenis = useLenis();
  const path = usePathname();

  useEffect(() => {
    if (!lenis) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lenis.destroy();
      return;
    }
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
    };
  }, [lenis]);

  // מעבר עמוד: Next גולל לראש, ו-Lenis צריך לדעת את זה כדי לא לקפוץ חזרה
  useEffect(() => {
    if (lenis && !location.hash) lenis.scrollTo(0, { immediate: true, force: true });
  }, [path, lenis]);

  return null;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true, syncTouch: false, autoRaf: false, anchors: true }}>
      <Bridge />
      {children}
    </ReactLenis>
  );
}
