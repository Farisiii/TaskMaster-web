'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import AuthHero from '@/components/auth/AuthHero'
import AuthInput from '@/components/auth/AuthInput'
import SocialAuth from '@/components/auth/SocialAuth'
import AuthHeader from '@/components/auth/AuthHeader'
import MobileHeader from '@/components/ui/MobileHeader'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await new Promise((r) => setTimeout(r, 1500))
      setIsLoading(false)
      toast.success('Welcome back!')
      router.push('/dashboard')
    } catch (error) {
      setIsLoading(false)
      toast.error('Something went wrong')
    }
  }

  return (
    <div className="h-screen w-full bg-brand-background flex flex-col lg:flex-row overflow-hidden font-sans">
      <MobileHeader />

      {/* Hero section otomatis tersembunyi/menyesuaikan di MobileHeader */}
      <AuthHero
        imageSrc="/images/login-illustration.webp"
        title={
          <>
            Your focus, <br />{' '}
            <span className="text-brand-lime">simplified.</span>
          </>
        }
        description="TaskMaster keeps your daily private tasks organized with high-level encryption."
      />

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full lg:w-1/3 h-full overflow-y-auto bg-white flex flex-col items-center custom-scrollbar shadow-[-20px_0_60px_-15px_rgba(29,77,79,0.05)] z-10"
      >
        <div className="w-full max-w-[480px] min-h-full flex flex-col px-6 py-10 lg:px-10 lg:py-14">
          <AuthHeader />

          <div className="mb-10 mt-8">
            <h1 className="text-3xl md:text-4xl xl:text-5xl font-black text-brand-text-primary tracking-tighter italic uppercase leading-none">
              Welcome <span className="text-brand-teal">back</span>
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-brand-text-muted font-bold mt-3 uppercase tracking-[0.15em] opacity-70">
              Please enter your credentials
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6 flex-grow">
            <AuthInput
              label="Email address"
              type="email"
              placeholder="yourgmail@gmail.com"
              value={form.email}
              onChange={(val) => setForm({ ...form, email: val })}
            />

            <AuthInput
              label="Password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(val) => setForm({ ...form, password: val })}
              showForgot={true}
              forgotHref="/forgot"
            />

            {/* BUTTON: Optimized hover & active state */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-14 flex items-center justify-center bg-brand-teal text-brand-lime font-black uppercase tracking-[0.2em] text-xs sm:text-sm rounded-2xl shadow-xl shadow-brand-teal/20 transition-all duration-200 lg:hover:bg-brand-teal/95 lg:hover:-translate-y-0.5 active:scale-[0.96] active:translate-y-0 disabled:opacity-70 mt-4 group touch-manipulation outline-none"
            >
              {isLoading ? (
                <LoadingSpinner />
              ) : (
                <span className="flex items-center gap-2">
                  Sign In to TaskMaster
                </span>
              )}
            </button>

            <div className="pt-4">
              <SocialAuth label="Verified Access" />
            </div>
          </form>

          {/* FOOTER: Touch-optimized Link */}
          <footer className="mt-16 text-center pb-6 border-t border-brand-border pt-8">
            <p className="text-[10px] sm:text-xs md:text-sm font-black uppercase tracking-widest text-brand-text-muted leading-relaxed">
              New to the system?{' '}
              <Link
                href="/signup"
                className="text-brand-teal inline-block lg:hover:text-brand-teal/80 active:opacity-60 transition-all underline underline-offset-4 decoration-2 px-2 py-1"
              >
                Join TaskMaster
              </Link>
            </p>
          </footer>
        </div>
      </motion.div>
    </div>
  )
}
