import Image from 'next/image'
import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'

interface AuthHeroProps {
  title: React.ReactNode
  description: string
  imageSrc: string
}

export default function AuthHero({
  title,
  description,
  imageSrc,
}: AuthHeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="hidden lg:flex lg:w-2/3 relative flex-col justify-end p-16 xl:p-24 bg-brand-teal overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt="Background"
          fill
          priority
          className="object-cover brightness-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-teal via-brand-teal/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-teal/40 to-transparent" />
      </div>

      <div className="relative z-10 space-y-8">
        <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-brand-lime/10 backdrop-blur-xl rounded-2xl border border-brand-lime/20 shadow-2xl">
          <ShieldCheck className="w-5 h-5 text-brand-lime" />
          <span className="text-[11px] font-black text-white uppercase tracking-[0.3em]">
            Military Grade Encryption
          </span>
        </div>

        <h2 className="text-5xl xl:text-7xl font-black text-white leading-[0.9] tracking-tighter italic uppercase drop-shadow-2xl">
          {title}
        </h2>
        <p className="text-lg xl:text-xl text-white/70 max-w-md font-bold italic tracking-tight">
          {description}
        </p>
      </div>

      {/* Decorative Neon Line */}
      <div className="absolute bottom-0 left-0 w-full h-1.5 bg-brand-lime shadow-[0_0_20px_rgba(180,255,61,0.5)]" />
    </motion.div>
  )
}
