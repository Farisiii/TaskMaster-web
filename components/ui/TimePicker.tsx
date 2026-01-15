'use client'
import { useState } from 'react'

export default function TimePicker() {
  const [hour, setHour] = useState('10')
  const [minute, setMinute] = useState('00')
  const [period, setPeriod] = useState<'AM' | 'PM'>('AM')

  const handleHourChange = (val: string) => {
    // Menghapus karakter non-angka
    const cleanVal = val.replace(/\D/g, '')
    const num = parseInt(cleanVal)
    if (cleanVal === '' || (num >= 0 && num <= 12)) {
      setHour(cleanVal.slice(0, 2))
    }
  }

  const handleMinuteChange = (val: string) => {
    const cleanVal = val.replace(/\D/g, '')
    const num = parseInt(cleanVal)
    if (cleanVal === '' || (num >= 0 && num <= 59)) {
      setMinute(cleanVal.slice(0, 2))
    }
  }

  return (
    <div className="flex flex-row items-center gap-3 sm:gap-4 select-none">
      {/* INPUT CONTAINER */}
      <div className="flex items-center bg-white border-2 border-brand-border rounded-[18px] sm:rounded-2xl p-1.5 px-3 sm:px-4 gap-1 sm:gap-2 focus-within:border-brand-teal focus-within:shadow-lg focus-within:shadow-brand-teal/5 transition-all">
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          value={hour}
          onChange={(e) => handleHourChange(e.target.value)}
          onBlur={() => setHour(hour.padStart(2, '0'))}
          /* text-base (16px) sangat krusial di mobile untuk mencegah auto-zoom iOS */
          className="w-10 sm:w-12 bg-transparent text-center font-black text-brand-teal text-base sm:text-xl outline-none appearance-none touch-manipulation"
          placeholder="00"
        />

        <span className="font-black text-brand-teal/30 animate-pulse">:</span>

        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          value={minute}
          onChange={(e) => handleMinuteChange(e.target.value)}
          onBlur={() => setMinute(minute.padStart(2, '0'))}
          className="w-10 sm:w-12 bg-transparent text-center font-black text-brand-teal text-base sm:text-xl outline-none appearance-none touch-manipulation"
          placeholder="00"
        />
      </div>

      {/* AM/PM TOGGLE */}
      <div className="flex bg-brand-teal/5 border border-brand-border rounded-[18px] p-1 shadow-inner">
        {(['AM', 'PM'] as const).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPeriod(p)}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-[12px] sm:rounded-xl text-[10px] sm:text-xs font-black transition-all duration-200 touch-manipulation outline-none active:scale-90 ${
              period === p
                ? 'bg-brand-teal text-brand-lime shadow-md shadow-brand-teal/20'
                : 'text-brand-text-muted lg:hover:text-brand-teal active:bg-brand-teal/10'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  )
}
