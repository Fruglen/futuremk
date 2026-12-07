import Image from "next/image";
import sizes from "@/lib/img-sizes.json";

const S = sizes as unknown as Record<string, [number, number]>;

export function imgSrc(name: string) {
  return `/img/${name}.jpg`;
}

/** Glen's photographs. Width/height come from the real files. */
export default function Photo({
  name,
  alt,
  className,
  sizes: sz = "(max-width: 900px) 100vw, 50vw",
  priority,
  style,
}: {
  name: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  style?: React.CSSProperties;
}) {
  const dim = S[name];
  if (!dim) throw new Error(`Unknown photo: ${name}`);
  return (
    <Image
      src={imgSrc(name)}
      alt={alt}
      width={dim[0]}
      height={dim[1]}
      sizes={sz}
      priority={priority}
      className={className}
      style={style}
      quality={78}
    />
  );
}

export function photoSize(name: string): [number, number] {
  return S[name];
}
