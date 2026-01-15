'use client'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

export default function AuthInput({
  label,
  type,
  placeholder,
  value,
  onChange,
  error,
  hint,
  showForgot,
  forgotHref = '#',
}: any) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'

  return (
    <div className="space-y-2 w-full group">
      <div className="flex justify-between items-end px-1">
        <label className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] text-brand-text-muted group-focus-within:text-brand-teal transition-colors">
          {label}
        </label>
        {isPassword && showForgot && (
          <Link
            href={forgotHref}
            className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-brand-teal lg:hover:text-brand-lime active:opacity-60 transition-all border-b border-brand-teal/20 py-0.5"
          >
            Forgot?
          </Link>
        )}
      </div>

      <div className="relative">
        <input
          type={isPassword ? (show ? 'text' : 'password') : type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          /* Penting: text-base (16px) pada mobile mencegah iOS melakukan auto-zoom 
            yang sering merusak desain layout saat input fokus.
          */
          className={`w-full px-5 py-4 xl:py-5 bg-brand-background border-2 rounded-[18px] lg:rounded-[20px] outline-none transition-all text-base md:text-base font-bold text-brand-text-primary placeholder:text-brand-text-muted/40 appearance-none tap-highlight-transparent ${
            error
              ? 'border-brand-state-danger bg-red-50'
              : 'border-transparent focus:border-brand-teal focus:bg-white lg:focus:shadow-xl lg:focus:shadow-brand-teal/5'
          }`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            /* Memperbesar touch target (p-3) agar mudah ditekan di HP */
            className="absolute right-2 top-1/2 -translate-y-1/2 text-brand-text-muted lg:hover:text-brand-teal active:scale-90 p-3 transition-all touch-manipulation outline-none"
          >
            {show ? (
              <EyeOff size={18} className="lg:w-5 lg:h-5" />
            ) : (
              <Eye size={18} className="lg:w-5 lg:h-5" />
            )}
          </button>
        )}
      </div>

      {(error || hint) && (
        <p
          className={`text-[9px] lg:text-[10px] ml-2 font-black uppercase tracking-widest ${
            error ? 'text-brand-state-danger' : 'text-brand-text-muted/60'
          }`}
        >
          {error || hint}
        </p>
      )}
    </div>
  )
}
