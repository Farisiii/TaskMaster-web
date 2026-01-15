'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { ChevronLeft, Sparkles } from 'lucide-react'
import CreateTaskForm from '@/components/createTask/createTaskForm/CreateTaskForm'

export default function CreateTaskFullPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const isEdit = searchParams.get('edit') === 'true'

  return (
    <div className="h-screen w-full bg-brand-background flex flex-col font-sans text-brand-text-primary overflow-hidden">
      {/* HEADER: Fixed Height & Z-Index */}
      <header className="h-[80px] w-full shrink-0 bg-brand-background/80 backdrop-blur-xl border-b border-brand-border/50 z-50">
        <div className="max-w-[1400px] mx-auto h-full px-6 flex items-center justify-between">
          {/* LEFT: Return Button */}
          <button
            onClick={() => router.back()}
            className="flex items-center gap-3 group shrink-0"
          >
            <div className="w-10 h-10 flex items-center justify-center bg-white rounded-2xl shadow-sm border border-brand-border transition-all duration-300">
              <ChevronLeft size={22} strokeWidth={3} />
            </div>
          </button>

          {/* CENTER: Title */}
          <h1 className="font-black text-brand-text-primary uppercase tracking-tighter italic text-lg text-center flex-1 min-w-0 truncate px-2">
            {isEdit ? 'Update' : 'New'}{' '}
            <span className="text-brand-teal underline decoration-brand-lime decoration-4 underline-offset-4">
              Task
            </span>
          </h1>

          {/* RIGHT: Balance Spacer */}
          <div className="flex justify-end shrink-0 w-10 sm:w-auto"></div>
        </div>
      </header>

      {/* SCROLLABLE AREA: Area ini yang akan menghandle scroll penuh */}
      <main className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
        <div className="max-w-[1400px] mx-auto w-full">
          <div className="grid grid-cols-1 gap-8 items-start">
            {/* LEFT COLUMN: Title Context */}
            <div className="space-y-6 px-6 pt-10 pb-4">
              <div className="space-y-3">
                <h2 className="text-4xl font-black text-brand-text-primary uppercase italic tracking-tighter leading-[0.85]">
                  {isEdit ? 'Refine' : 'Ignite'} <br />
                  <span className="text-brand-teal">The Flow.</span>
                </h2>
                <div className="w-20 h-1.5 bg-brand-lime rounded-full" />
              </div>
              <p className="text-brand-text-secondary text-sm font-bold leading-relaxed max-w-xs opacity-80">
                {isEdit
                  ? 'Adjust parameters of your mission. Precision leads to mastery.'
                  : 'Orchestrate a new assignment. Start with clarity.'}
              </p>
            </div>

            {/* RIGHT COLUMN: Form Card */}
            <div className="bg-white rounded-t-[32px] py-10 px-6 border border-brand-border shadow-xl shadow-brand-teal/5 relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-lime/5 rounded-full blur-3xl pointer-events-none" />

              {/* Form Component */}
              <CreateTaskForm isMobile={true} isEdit={isEdit} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
