import Image from "next/image";
import { large, images, type ImageKey } from "@/content/images";

type Props = {
  k: ImageKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
  caption?: string | boolean;
  mask?: boolean;
  delay?: number;
  ratio?: string;
  style?: React.CSSProperties;
};

/** Art-directed image frame: crop ratio, grain, optional mask reveal and caption. */
export function Img({ k, className, sizes = "(min-width: 1100px) 40vw, 100vw", priority, caption, mask = true, delay = 0, ratio, style }: Props) {
  const i = large(k);
  return (
    <figure className={className} style={style}>
      <div className="frame" data-mask={mask ? "" : undefined} style={{ aspectRatio: ratio ?? `${i.width} / ${i.height}`, ["--d" as string]: `${delay}s` }}>
        <Image src={i.src} alt={i.alt} width={i.width} height={i.height} sizes={sizes} priority={priority} quality={90} />
      </div>
      {caption !== undefined && caption !== false && (
        <figcaption className="caption">
          <span>{typeof caption === "string" ? caption : i.subject}</span>
        </figcaption>
      )}
    </figure>
  );
}
