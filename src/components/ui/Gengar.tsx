import Image from "next/image";

// The sprite is 58x56 native pixels. Widths are whole multiples of that (3x, 4x, 5x) so every
// art pixel lands on the same number of screen pixels and stays crisp.
export const Gengar = () => (
  <Image
    src="/gengar.png"
    alt="Pixel art of Gengar grinning"
    width={58}
    height={56}
    unoptimized
    className="h-auto w-[174px] transition-transform duration-300 [image-rendering:pixelated] sm:w-[232px] lg:w-[290px] motion-safe:hover:-rotate-3 motion-safe:hover:scale-105"
  />
);
