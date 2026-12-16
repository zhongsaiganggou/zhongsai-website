import { Image } from '@/components/ui/image';
import type { FactoryPhoto } from '@/lib/factoryPhotos';
import type { Lang } from '@/lib/i18n';

interface FactoryPhotoCardProps {
  photo: FactoryPhoto;
  lang: Lang;
  /** 卡片外框额外样式 */
  className?: string;
  /** 图片裁切比例，默认 4:3（与原图比例一致） */
  aspectClassName?: string;
  /** 是否显示说明文字 */
  showCaption?: boolean;
}

/** 工厂照片卡片：统一走 Image 组件（懒加载 + 异步解码）+ 布局占位，避免 CLS */
export default function FactoryPhotoCard({
  photo,
  lang,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  showCaption = true,
}: FactoryPhotoCardProps) {
  return (
    <figure className={`overflow-hidden rounded-xl border border-border/40 bg-card ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt[lang]}
        width={800}
        height={600}
        loading="lazy"
        decoding="async"
        className={`${aspectClassName} w-full object-cover`}
      />
      {showCaption && (
        <figcaption className="px-3 py-2.5 text-xs md:text-sm leading-relaxed text-muted-foreground">
          {photo.caption[lang]}
        </figcaption>
      )}
    </figure>
  );
}
