import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  /** A capture of the screen alone, without any phone around it. */
  src: string;
  alt: string;
  sizes: string;
  /** Give it a width or a height; the other one follows. */
  className?: string;
};

// An iPhone drawn around a capture: titanium edge, thin black bezel, Dynamic Island and side keys (see .iphone in
// globals.css).
export const IPhone = ({ src, alt, sizes, className }: Props) => (
  <span className={cn("iphone", className)}>
    <span className="iphone-body">
      <span className="iphone-bezel">
        <span className="iphone-screen">
          <Image src={src} alt={alt} fill sizes={sizes} draggable={false} className="object-cover object-top" />
        </span>
      </span>
    </span>
  </span>
);
