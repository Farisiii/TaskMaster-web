'use client'

import { useState } from 'react'
import { ChevronLeft, Mail, User, ShieldCheck } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { DUMMY_DATA } from '@/constants/dummyData'
import EditProfileModal from '@/components/dashboard/modal/EditProfileModal'
import { SettingItem } from '@/components/account/AccountComponents'
import { PerformanceStats } from '@/components/account/PerformanceStats'
import { ProfileSidebar } from '@/components/account/ProfileSidebar'

export default function AccountPage() {
  const router = useRouter()
  const [userData, setUserData] = useState({
    name: DUMMY_DATA.user.name,
    email: DUMMY_DATA.user.email,
  })

  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean
    type: 'name' | 'email'
  }>({
    isOpen: false,
    type: 'name',
  })

  const openEditModal = (type: 'name' | 'email') => {
    setModalConfig({ isOpen: true, type })
  }

  const handleUpdateValue = (newValue: string) => {
    setUserData((prev) => ({
      ...prev,
      [modalConfig.type]: newValue,
    }))
  }

  return (
    <div className="h-screen overflow-y-auto custom-scrollbar bg-brand-background font-sans text-brand-text-primary ">
      {/* HEADER */}
      <div className="sticky top-0 z-[100] bg-brand-background/80 backdrop-blur-xl border-b border-brand-border/50">
        <header className="max-w-[1440px] mx-auto p-4 sm:p-6 lg:px-10 flex items-center justify-between gap-4">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 group shrink-0 active:scale-90 transition-transform duration-200"
          >
            <div className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-white rounded-xl sm:rounded-2xl shadow-sm border border-brand-border lg:group-hover:bg-brand-teal lg:group-hover:text-white transition-all duration-300">
              <ChevronLeft size={20} strokeWidth={2.5} />
            </div>
            <div className="hidden md:flex flex-col items-start leading-none">
              <span className="text-[8px] font-black uppercase tracking-[0.3em] text-brand-text-muted mb-1">
                Return
              </span>
              <span className="text-xs font-black uppercase italic tracking-tighter">
                Dashboard
              </span>
            </div>
          </button>

          <h1 className="font-black text-brand-text-primary uppercase tracking-tighter italic text-base sm:text-lg lg:text-3xl text-center flex-1 truncate px-2">
            Account{' '}
            <span className="text-brand-teal underline decoration-brand-lime decoration-2 lg:decoration-4 underline-offset-4">
              Information
            </span>
          </h1>

          <div className="flex justify-end shrink-0 min-w-[40px] md:min-w-[128px]">
            <div className="hidden md:flex items-center gap-3 bg-brand-teal/5 px-5 py-2.5 rounded-2xl border border-brand-teal/10">
              <ShieldCheck size={16} className="text-brand-teal" />
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-brand-teal">
                Verified
              </span>
            </div>
          </div>
        </header>
      </div>

      <main className="max-w-[1440px] mx-auto p-4 sm:px-6 sm:pb-10 lg:px-10 lg:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">
          <ProfileSidebar userData={userData} onEdit={openEditModal} />

          <div className="lg:col-span-8 xl:col-span-8 space-y-12 pb-8">
            <PerformanceStats stats={DUMMY_DATA.stats} />

            {/* Security Section */}
            <section className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-brand-border/60" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-text-muted shrink-0">
                  Security & Identity
                </h3>
                <div className="h-px flex-1 bg-brand-border/60" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                <SettingItem
                  icon={User}
                  label="Full Name"
                  value={userData.name}
                  description="Managed Profile Name"
                  onClick={() => openEditModal('name')}
                />
                <SettingItem
                  icon={Mail}
                  label="Gmail Address"
                  value={userData.email}
                  description="Update Managed Email"
                  onClick={() => openEditModal('email')}
                />
              </div>
            </section>
          </div>
        </div>
      </main>

      <EditProfileModal
        isOpen={modalConfig.isOpen}
        onClose={() => setModalConfig((prev) => ({ ...prev, isOpen: false }))}
        type={modalConfig.type}
        currentValue={
          modalConfig.type === 'name' ? userData.name : userData.email
        }
        onSave={handleUpdateValue}
      />
    </div>
  )
}
