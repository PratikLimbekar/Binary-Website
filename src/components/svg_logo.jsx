import './svg_logo.css';
import { motion } from 'framer-motion';

export function Logo() {
  return (
    <>
      <div className='logo'>
        <motion.svg viewBox="0 0 600 300" width="600" height="300" xmlns="http://www.w3.org/2000/svg"
            initial='hidden' animate='visible'
        >
      {/* Background */}
      <rect width="100%" height="100%" fill="black" />

      {/* Outer rounded rectangle */}
      <motion.rect
        x="100"
        y="75"
        rx="75"
        ry="75"
        width="400"
        height="150"
        stroke="#444"
        strokeWidth="2"
        fill="none"
        initial = {{pathLength: 0}}
        animate = {{pathLength: 1}}
        transition={{ duration: 2, ease: 'easeInOut'}}
      />

      {/* Left Circle */}
      <motion.circle
        cx="200"
        cy="150"
        r="60"
        stroke="white"
        strokeWidth="2"
        fill="none"
        initial = {{pathLength: 0}}
        animate = {{pathLength: 1}}
        transition={{duration: 1, ease: 'easeInOut', delay: 1}}
      />

      {/* Right Circle */}
      <motion.circle
        cx="400"
        cy="150"
        r="60"
        stroke="white"
        strokeWidth="2"
        fill="none"
        initial = {{pathLength: 0}}
        animate = {{pathLength: 1}}
        transition={{duration: 1, ease: 'easeInOut', delay: 1}}
      />
    </motion.svg>
      </div>
    </>
  )
}

export default Logo
