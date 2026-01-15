'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'
import AuthHero from '@/components/auth/AuthHero'
import AuthInput from '@/components/auth/AuthInput'
import SocialAuth from '@/components/auth/SocialAuth'
import AuthHeader from '@/components/auth/AuthHeader'
import MobileHeader from '@/components/ui/MobileHeader'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function SignUpPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await new Promise((r) => setTimeout(r, 1500))
      setIsLoading(false)
      toast.success('Welcome to TaskMaster Suite!')
      router.push('/dashboard')
    } catch (error) {
      setIsLoading(false)
      toast.error('Registration failed. Please try again.')
    }
  }

  return (
    <div className="h-screen w-full bg-brand-background flex flex-col lg:flex-row overflow-hidden font-sans">
      <MobileHeader />

      <AuthHero
        imageSrc="/images/signup-illustration.webp"
        title={
          <>
            Orchestrate <br />{' '}
            <span className="text-brand-lime">Your Future.</span>
          </>
        }
        description="Join an elite workspace designed for peak productivity and digital privacy."
      />

      {/* RIGHT SIDE CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full lg:w-1/3 h-full overflow-y-auto bg-white flex flex-col items-center custom-scrollbar shadow-[-20px_0_60px_-15px_rgba(29,77,79,0.05)] z-10"
      >
        <div className="w-full max-w-[480px] min-h-full flex flex-col px-6 py-10 lg:px-10 lg:py-14">
          <AuthHeader />

          {/* Headline Section */}
          <div className="mb-10 mt-8">
            <h1 className="text-3xl md:text-4xl xl:text-5xl font-black text-brand-text-primary tracking-tighter italic uppercase leading-none">
              Create <span className="text-brand-teal">account</span>
            </h1>
            <p className="text-[10px] sm:text-xs md:text-sm font-black text-brand-text-muted mt-3 uppercase tracking-[0.2em] opacity-70">
              Start your digital legacy today
            </p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-5 flex-grow">
            <AuthInput
              label="Full Name"
              type="text"
              placeholder="Alex Johnson"
              value={form.name}
              onChange={(val: string) => setForm({ ...form, name: val })}
            />

            <AuthInput
              label="Email address"
              type="email"
              placeholder="yourgmail@gmail.com"
              value={form.email}
              onChange={(val: string) => setForm({ ...form, email: val })}
            />

            <div className="space-y-2">
              <AuthInput
                label="Secure Password"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(val: string) => setForm({ ...form, password: val })}
                hint="Use at least 8 strong characters"
              />
            </div>

            {/* BUTTON: Optimized hover and active state */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-14 flex items-center justify-center bg-brand-teal text-brand-lime font-black uppercase tracking-[0.2em] text-xs sm:text-sm rounded-2xl shadow-xl shadow-brand-teal/20 lg:hover:bg-brand-teal/95 active:scale-[0.96] disabled:opacity-70 mt-4 group transition-all duration-200 touch-manipulation outline-none"
            >
              {isLoading ? (
                <LoadingSpinner />
              ) : (
                <span className="flex items-center gap-2">
                  Initialize TaskMaster
                </span>
              )}
            </button>

            <div className="pt-4">
              <SocialAuth label="Quick Enrollment" />
            </div>
          </form>

          {/* Footer Section */}
          <footer className="mt-16 text-center pb-6 border-t border-brand-border pt-8">
            <p className="text-[10px] sm:text-xs md:text-sm font-black uppercase tracking-widest text-brand-text-muted leading-relaxed">
              Already in the system?{' '}
              <Link
                href="/login"
                className="text-brand-teal inline-block lg:hover:text-brand-teal/80 active:opacity-60 transition-all underline underline-offset-4 decoration-2 px-2 py-1"
              >
                Log in instead
              </Link>
            </p>
          </footer>
        </div>
      </motion.div>
    </div>
  )
}
