/* eslint-disable @next/next/no-img-element */

// Monograma AS (public/images/as-logo.svg, proporción 109 × 147,5).
export default function LogoMark({
  className,
  height = 40,
}: {
  className?: string;
  height?: number;
  priority?: boolean;
}) {
  return (
    <img
      src="/images/as-logo.svg"
      alt="Andrés Sbrancia"
      width={Math.round((height * 109) / 147.5)}
      height={height}
      className={className}
    />
  );
}
