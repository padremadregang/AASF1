import Image from "next/image";

// Monograma AS extraído del CV/Portfolio en PDF (proporción 142×194).
export default function LogoMark({
  className,
  height = 40,
  priority = false,
}: {
  className?: string;
  height?: number;
  priority?: boolean;
}) {
  return (
    <Image
      src="/images/as-logo.svg"
      alt="Andrés Sbrancia"
      width={Math.round((height * 142) / 194)}
      height={height}
      className={className}
      priority={priority}
    />
  );
}
