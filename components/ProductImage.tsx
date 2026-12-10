import type { ProductImage as Img } from '@/lib/commerce';

// Plain <img>: phase 1 pictures are local SVG stand-ins. Switch to next/image when real photos arrive.
export function ProductImage({ image, priority = false, sizes }: { image?: Img; priority?: boolean; sizes?: string }) {
  if (!image) return <div className="stage stage-empty"><span>No picture yet</span></div>;
  return (
    <div className="stage">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.src} alt={image.alt} width={400} height={400} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" sizes={sizes} />
    </div>
  );
}
