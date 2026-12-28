import { ImageOff } from "lucide-react";
import Image from "next/image";
import { cn } from "cn";

import { isHttpUrl } from "@/lib/is-http-url";

type ProductImageProps = {
  src: string | null;
  alt: string;
  className?: string;
};

export function ProductImage({ src, alt, className }: ProductImageProps) {
  return (
    <div
      className={cn(
        "relative flex aspect-square items-center justify-center overflow-hidden bg-muted text-muted-foreground",
        className,
      )}
    >
      {src && isHttpUrl(src) ? (
        // Sellers can link to any host, which the image optimizer would reject.
        <Image src={src} alt={alt} fill unoptimized className="object-cover" />
      ) : (
        <ImageOff className="size-6" aria-hidden />
      )}
    </div>
  );
}
