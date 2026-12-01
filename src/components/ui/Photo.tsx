import { motion } from 'framer-motion'
import type { ImageAsset } from '../../types'
import { easeOut, inView } from './motion'

const shapes = {
  arch: 'rounded-t-full',
  oval: 'rounded-full',
  rect: '',
}

interface Props {
  image: ImageAsset
  sizes: string
  shape?: keyof typeof shapes
  className?: string
  imgClassName?: string
}

/** Photo with a shaped frame, a shared blush-monochrome tone, and a reveal on scroll. */
export function Photo({ image, sizes, shape = 'rect', className = '', imgClassName = '' }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 1, ease: easeOut }}
      className={`relative isolate overflow-hidden ${shapes[shape]} ${className}`}
    >
      <motion.img
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={inView}
        transition={{ duration: 1.8, ease: easeOut }}
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover grayscale contrast-[1.06] brightness-[1.04] ${imgClassName}`}
      />
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-blush mix-blend-color opacity-35" />
    </motion.div>
  )
}
