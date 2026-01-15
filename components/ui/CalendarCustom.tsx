'use client'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function CalendarCustom() {
  const today = new Date()
  const [viewDate, setViewDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date())

  const currentMonth = viewDate.getMonth()
  const currentYear = viewDate.getFullYear()

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()

  const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => i)

  const nextMonth = () =>
    setViewDate(new Date(currentYear, currentMonth + 1, 1))
  const prevMonth = () => {
    if (currentYear > today.getFullYear() || currentMonth > today.getMonth()) {
      setViewDate(new Date(currentYear, currentMonth - 1, 1))
    }
  }

  const isPrevDisabled =
    currentYear === today.getFullYear() && currentMonth === today.getMonth()

  const isSelected = (date: number) => {
    return (
      selectedDate?.getDate() === date &&
      selectedDate?.getMonth() === currentMonth &&
      selectedDate?.getFullYear() === currentYear
    )
  }

  return (
    <div className="bg-white rounded-[28px] sm:rounded-[32px] p-4 sm:p-6 border-2 border-brand-border w-full shadow-xl shadow-brand-teal/5 select-none">
      {/* HEADER NAV */}
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <button
          onClick={prevMonth}
          disabled={isPrevDisabled}
          className={`p-2 lg:p-3 rounded-xl transition-all active:scale-90 touch-manipulation ${
            isPrevDisabled
              ? 'opacity-10 cursor-not-allowed'
              : 'text-brand-teal lg:hover:bg-brand-teal/5'
          }`}
        >
          <ChevronLeft size={20} className="sm:w-6 sm:h-6" strokeWidth={3} />
        </button>

        <div className="flex flex-col items-center">
          <span className="text-xl sm:text-2xl font-black text-brand-text-primary uppercase italic tracking-tighter leading-none">
            {monthNames[currentMonth]}
          </span>
          <span className="text-[10px] sm:text-xs font-black text-brand-teal tracking-[0.3em] sm:tracking-[0.4em] uppercase mt-1 sm:mt-2">
            {currentYear}
          </span>
        </div>

        <button
          onClick={nextMonth}
          className="p-2 lg:p-3 rounded-xl text-brand-teal transition-all active:scale-90 touch-manipulation lg:hover:bg-brand-teal/5"
        >
          <ChevronRight size={20} className="sm:w-6 sm:h-6" strokeWidth={3} />
        </button>
      </div>

      {/* CALENDAR GRID */}
      <div className="grid grid-cols-7 gap-y-1 sm:gap-y-2 text-center items-center justify-items-center">
        {['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'].map((day) => (
          <span
            key={day}
            className="text-[9px] sm:text-[10px] font-black text-brand-text-muted uppercase tracking-[0.2em] mb-2 sm:mb-4"
          >
            {day}
          </span>
        ))}

        {blanks.map((blank) => (
          <div
            key={`blank-${blank}`}
            className="aspect-square w-full max-w-[40px] sm:max-w-[48px]"
          />
        ))}

        {dates.map((date) => {
          const isDatePast =
            new Date(currentYear, currentMonth, date) <
            new Date(new Date().setHours(0, 0, 0, 0))

          return (
            <button
              key={date}
              disabled={isDatePast}
              onClick={() =>
                setSelectedDate(new Date(currentYear, currentMonth, date))
              }
              className={`aspect-square w-full max-w-[38px] sm:max-w-[48px] flex items-center justify-center rounded-xl sm:rounded-2xl text-xs sm:text-sm font-black transition-all touch-manipulation relative outline-none
                ${
                  isSelected(date)
                    ? 'bg-brand-teal text-brand-lime shadow-lg shadow-brand-teal/30 scale-105 z-10'
                    : isDatePast
                    ? 'text-brand-text-muted/20 cursor-not-allowed'
                    : 'text-brand-text-secondary lg:hover:bg-brand-lime/20 lg:hover:text-brand-teal active:scale-95 active:bg-brand-lime/30'
                }`}
            >
              {date}
              {/* Indicator today dot */}
              {date === today.getDate() &&
                currentMonth === today.getMonth() &&
                currentYear === today.getFullYear() &&
                !isSelected(date) && (
                  <div className="absolute bottom-1.5 w-1 h-1 bg-brand-teal rounded-full" />
                )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
