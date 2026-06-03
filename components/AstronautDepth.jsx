import Image from "next/image";

/**
 * Decorative floating astronaut used as a parallax/depth layer.
 *
 * Depth is faked with three tiers (`far` | `mid` | `near`) that scale size,
 * blur, opacity and drift speed so the astronauts read as being at different
 * distances. Purely decorative → aria-hidden + non-priority (lazy) loading.
 *
 * `size` = desktop width (px). `mobile` = width on <=900px (defaults to ~62%
 * of `size`) so the astronauts tuck into corners without covering text.
 */
export default function AstronautDepth({
  src,
  depth = "mid",
  size = 160,
  mobile,
  mobilePos,
  style,
  className = "",
  onDark = false,
  priority = false,
}) {
  const mobileSize = mobile ?? Math.round(size * 0.62);
  // Optional per-breakpoint reposition for the few spots where the desktop
  // anchor would collide with wrapped text on narrow screens.
  const mposVars = mobilePos
    ? {
        "--mt": mobilePos.top ?? "auto",
        "--mr": mobilePos.right ?? "auto",
        "--mb": mobilePos.bottom ?? "auto",
        "--ml": mobilePos.left ?? "auto",
      }
    : null;
  return (
    <div
      aria-hidden="true"
      className={`astro-depth depth-${depth} ${onDark ? "depth-on-dark" : ""} ${
        mobilePos ? "astro-mpos" : ""
      } ${className}`}
      style={{
        "--w": `${size}px`,
        "--wm": `${mobileSize}px`,
        width: "var(--w)",
        ...mposVars,
        ...style,
      }}
    >
      <Image
        src={`/astronautas/${src}.png`}
        alt=""
        width={2043}
        height={2231}
        sizes={`(max-width:900px) ${mobileSize}px, ${size}px`}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        draggable={false}
      />
    </div>
  );
}
