import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ImageAsset } from '../../types'
import { easeOut, inView } from './motion'

type RevealProps = HTMLMotionProps<'div'> & { delay?: number }

export function Reveal({ delay = 0, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.8, ease: easeOut, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

interface ImageRevealProps {
  image: ImageAsset
  sizes: string
  className?: string
  imgClassName?: string
}

/** Photo that wipes up into view, with a slow settle of the zoom. */
export function ImageReveal({ image, sizes, className = '', imgClassName = '' }: ImageRevealProps) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(100% 0 0 0)' }}
      whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
      viewport={inView}
      transition={{ duration: 1.1, ease: easeOut }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={inView}
        transition={{ duration: 1.6, ease: easeOut }}
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </motion.div>
  )
}
