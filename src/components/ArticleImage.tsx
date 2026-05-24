import Image from 'next/image'

import { articleImageAlt, articleImageUrl } from '@/lib/images'
import type { Article } from '@/lib/types'

type ArticleImageProps = {
  article: Article
  className?: string
  priority?: boolean
  size?: 'card' | 'hero'
}

export function ArticleImage({ article, className = '', priority = false, size = 'card' }: ArticleImageProps) {
  const imageUrl = articleImageUrl(article, size)

  if (!imageUrl) {
    return (
      <div
        aria-label=""
        className={`flex items-center justify-center bg-gradient-to-br from-blue-100 via-sky-50 to-slate-100 text-3xl font-bold text-blue-500 ${className}`}
      >
        {article.title.charAt(0)}
      </div>
    )
  }

  return (
    <Image
      alt={articleImageAlt(article)}
      className={`object-cover ${className}`}
      height={size === 'hero' ? 720 : 360}
      priority={priority}
      src={imageUrl}
      width={size === 'hero' ? 1280 : 640}
    />
  )
}
