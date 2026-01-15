import Image from 'next/image'

export default function AuthHeader() {
  return (
    <div className="hidden lg:flex sticky top-0 z-30 bg-white items-center gap-4 py-4 mb-4 justify-start w-full">
      <div className="relative w-14 h-14 xl:w-16 xl:h-16 rounded-[20px] overflow-hidden shadow-2xl shadow-brand-teal/10 border border-brand-border shrink-0 ring-4 ring-brand-background">
        <Image
          src="/images/logo.webp"
          alt="Logo"
          fill
          priority
          className="object-cover"
        />
      </div>
      <div className="flex flex-col">
        <span className="text-2xl xl:text-3xl font-black text-brand-teal tracking-tighter uppercase italic leading-none">
          TaskMaster
        </span>
        <span className="text-[10px] xl:text-xs font-black text-brand-lime bg-brand-teal px-2 py-0.5 rounded-md tracking-[0.2em] uppercase mt-1 w-fit">
          Productivity Suite
        </span>
      </div>
    </div>
  )
}
