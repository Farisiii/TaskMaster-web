export const DUMMY_DATA = {
  // Informasi Utama Pengguna
  user: {
    id: 'user_01',
    name: 'John Doe',
    avatar: 'JD',
    accountType: 'Pro Account',
    email: 'john.doe@taskmaster.com',
  },

  // Di file constants/dummyData.ts
  stats: {
    totalPerformance: 82,
    summary: {
      completed: 542,
      active: 84,
      missed: 32,
    },
    // Data Mingguan murni jumlah tugas
    weeklyAnalysis: [
      { name: 'Monday', completed: 45, missed: 5 },
      { name: 'Tuesday', completed: 52, missed: 2 },
      { name: 'Wednesday', completed: 38, missed: 8 },
      { name: 'Thursday', completed: 65, missed: 1 },
      { name: 'Friday', completed: 48, missed: 4 },
      { name: 'Saturday', completed: 20, missed: 0 },
      { name: 'Sunday', completed: 15, missed: 0 },
    ],
  },

  // Daftar Tugas (Tasks)
  tasks: [
    {
      id: 'task_01',
      title: 'Design UI Mockups for Dashboard',
      deadline: 'Oct 24, 2023',
      time: '09:00 AM',
      isCompleted: false,
      isUrgent: true,
      category: 'DESIGN',
      tags: ['DESIGN', 'PROJECT'],
    },
    {
      id: 'task_04',
      title:
        'Weekly Grocery Shopping checking madang durung boosss ngantuk bangett loh emang iya aku juga ngantuk bangett sih koe kepriweeeee',
      deadline: 'Today',
      time: '06:00 PM',
      isCompleted: true,
      isUrgent: false,
      category: 'PERSONAL',
      tags: ['PERSONAL', 'LIFE', 'Rebahan', 'Kopi', 'Susu', 'Teh', 'Mikky'],
    },
    {
      id: 'task_06',
      title: 'Fix Navigation Bug on Mobile',
      deadline: 'Oct 25, 2023',
      time: '10:30 AM',
      isCompleted: false,
      isUrgent: true,
      category: 'WORK',
      tags: ['BUG', 'MOBILE'],
    },
    {
      id: 'task_08',
      title: 'Update Project Documentation',
      deadline: 'Oct 30, 2023',
      time: '04:00 PM',
      isCompleted: false,
      isUrgent: false,
      category: 'WORK',
      tags: ['DOCS', 'Badung', 'Dododl', 'Coko'],
    },
  ],
}
