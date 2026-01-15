'use client'
import { ChevronRight } from 'lucide-react'
import CalendarCustom from '@/components/ui/CalendarCustom'
import TimePicker from '@/components/ui/TimePicker'

// Sub-components
import { FormLabel, FormSection } from './FormSection'
import { TagSystem } from './TagSystem'
import { PrioritySwitch } from './PrioritySwitch'

export default function CreateTaskForm({ isMobile = false, isEdit = false }) {
  return (
    <div
      className={`space-y-10 md:space-y-14 font-sans ${
        isMobile ? 'p-1 pb-10' : 'p-2 pb-6'
      }`}
    >
      {/* SECTION 1: TITLE & PRIORITY */}
      <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
        <FormSection className="flex-1">
          <FormLabel>Task Title</FormLabel>
          <input
            type="text"
            placeholder="What needs to be done?"
            className="w-full bg-white border-2 border-brand-border rounded-[24px] p-4 md:p-5 text-sm md:text-lg font-bold text-brand-text-primary focus:border-brand-teal outline-none transition-all shadow-sm"
          />
        </FormSection>
        <PrioritySwitch />
      </div>

      {/* SECTION 2: DATE & SCHEDULE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <FormSection className="lg:col-span-7">
          <FormLabel>Execution Date</FormLabel>
          <CalendarCustom />
        </FormSection>

        <FormSection className="lg:col-span-5 space-y-10">
          <div>
            <FormLabel>Set Time Schedule</FormLabel>
            <TimePicker />
          </div>

          <div>
            <FormLabel>Work Category</FormLabel>
            <div className="relative group">
              <select className="w-full bg-white border-2 border-brand-border rounded-[22px] p-4 md:p-5 text-sm md:text-base font-bold text-brand-text-primary outline-none appearance-none cursor-pointer group-hover:border-brand-teal/30 focus:border-brand-teal transition-all shadow-sm">
                <option>WORK</option>
                <option>DESIGN</option>
                <option>PERSONAL</option>
              </select>
              <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-brand-teal">
                <ChevronRight size={22} className="rotate-90" />
              </div>
            </div>
          </div>

          <TagSystem />
        </FormSection>
      </div>

      {/* SECTION 3: NOTES */}
      <FormSection>
        <FormLabel>Additional Notes</FormLabel>
        <textarea
          placeholder="Any specific instructions for this task?"
          className="w-full min-h-[160px] bg-white border-2 border-brand-border rounded-[32px] p-6 text-sm md:text-base font-medium text-brand-text-primary outline-none focus:border-brand-teal transition-all shadow-sm resize-none"
        />
      </FormSection>

      {/* SUBMIT */}
      <div className="pt-4 flex justify-center">
        <button className="w-full md:w-3/5 lg:w-2/3 bg-brand-lime text-brand-teal py-4 lg:py-5 rounded-[40px] font-black uppercase tracking-[0.4em] text-sm md:text-lg flex items-center justify-center gap-5 shadow-lg transition-all group active:scale-95 hover:brightness-105">
          {isEdit ? 'Update Task' : 'Confirm Creation'}
          <ChevronRight
            size={28}
            strokeWidth={4}
            className="group-hover:translate-x-3 transition-transform duration-300"
          />
        </button>
      </div>
    </div>
  )
}
