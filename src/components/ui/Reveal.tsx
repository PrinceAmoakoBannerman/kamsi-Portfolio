import { motion, type HTMLMotionProps } from 'framer-motion'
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
