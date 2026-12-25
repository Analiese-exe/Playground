import images from "@/data/images.json";

interface ImageInfo {
  name: string;
  width: number;
  height: number;
  widths: number[];
}

const manifest = images as Record<string, ImageInfo>;

const fileFor = (info: ImageInfo, width: number) => `/img/${info.name}-${width}.webp`;

export function largestFile(src: string) {
  const info = manifest[src];
  return fileFor(info, info.widths[info.widths.length - 1]);
}

interface PictureProps {
  src: string;
  alt: string;
  /** How wide the image is drawn, in the format of the HTML `sizes` attribute. */
  sizes: string;
  className?: string;
  /** For images visible as soon as the page opens. */
  priority?: boolean;
}

export function Picture({ src, alt, sizes, className, priority = false }: PictureProps) {
  const info = manifest[src];

  if (!info) {
    throw new Error(`No resized version of "${src}". Run "npm run images".`);
  }

  return (
    <img
      className={className}
      src={largestFile(src)}
      srcSet={info.widths.map((width) => `${fileFor(info, width)} ${width}w`).join(", ")}
      sizes={sizes}
      width={info.width}
      height={info.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
