import Image from 'next/image'

export default function MobileHeader() {
  return (
    <div className="lg:hidden w-full bg-white border-b border-brand-border px-6 py-5 flex items-center justify-center sticky top-0 z-50 backdrop-blur-md bg-white/90">
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-brand-border shadow-sm ring-2 ring-brand-teal/5">
          <Image
            src="/images/logo.webp"
            alt="Logo"
            fill
            className="object-cover"
          />
        </div>
        <span className="font-black text-brand-teal uppercase tracking-tighter text-xl italic">
          TaskMaster
        </span>
      </div>
    </div>
  )
}
