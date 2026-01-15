'use client'
import { motion } from 'framer-motion'

export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
        className="w-6 h-6 border-4 border-brand-teal/20 border-t-brand-lime rounded-full shadow-sm"
      />
    </div>
  )
}
