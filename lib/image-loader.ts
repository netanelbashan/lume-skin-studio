// הגדלים נוצרים מראש ב-scripts/images.mjs: hero.webp -> hero-640.webp
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src.replace(/\.webp$/, `-${width}.webp`)}`;
}
