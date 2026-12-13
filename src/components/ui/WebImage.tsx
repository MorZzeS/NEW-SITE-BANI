import Image, { type ImageProps } from 'next/image'
import { webImage } from '@/lib/web-image'

export default function WebImage({ src, ...props }: ImageProps) {
  return <Image {...props} src={typeof src === 'string' ? webImage(src) : src} />
}
