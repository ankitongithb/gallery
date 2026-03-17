import { useEffect, useState } from 'react'
import { getDashboard } from '../api'
import { FolderLock, StickyNote, BellRing, CalendarDays, ShieldCheck } from 'lucide-react'
import { format } from 'date-fns'
import Spinner from '../components/Spinner'
import toast from 'react-hot-toast'

function StatCard({ icon: Icon, label, value, colorClass }) {
  return (
    <div className={`stat-card relative overflow-hidden group border-white/5`}>
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colorClass} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity duration-500`} />
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br ${colorClass} shadow-lg relative z-10`}>
        <Icon size={24} className="text-white" />
      </div>
      <div className="relative z-10">
        <p className="text-4xl font-extrabold text-white tracking-tight">{value}</p>
        <p className="text-sm font-medium text-gray-400 mt-1">{label}</p>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDashboard()
      .then(r => setData(r.data))
      .catch(() => toast.error('Failed to load dashboard'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner overlay />

  return (
    <div className="p-4 sm:p-6 lg:p-8 animate-fade-in relative">
      {/* Background ambient light */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Welcome Hero */}
      <div className="mb-10 relative">
        <h1 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Welcome back, <br className="sm:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-violet-400">
            {data?.userName?.split(' ')[0]}
          </span> 👋
        </h1>
        <p className="text-gray-400 mt-3 text-lg font-medium">Your personal digital sanctuary is secure and ready.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        <StatCard icon={FolderLock}  label="Secure Documents" value={data?.totalDocuments ?? 0}  colorClass="from-blue-500 to-indigo-600 shadow-blue-500/30" />
        <StatCard icon={StickyNote}  label="Secret Notes"     value={data?.totalNotes ?? 0}      colorClass="from-purple-500 to-fuchsia-600 shadow-purple-500/30" />
        <StatCard icon={BellRing}    label="Active Reminders" value={data?.totalReminders ?? 0}  colorClass="from-amber-500 to-orange-600 shadow-amber-500/30" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Reminders */}
        <div className="lg:col-span-2 glass-card rounded-[24px] p-6 sm:p-8 border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-3">
              <CalendarDays className="text-primary-400" size={24} />
              Upcoming Reminders
            </h2>
            <span className="tag !bg-white/5 !border-white/10 !text-gray-400">Next 30 Days</span>
          </div>

          {data?.upcomingReminders?.length === 0 ? (
            <div className="text-center py-12 rounded-2xl bg-white/[0.02] border border-white/5 border-dashed">
              <div className="w-16 h-16 rounded-full bg-white/[0.05] flex items-center justify-center mx-auto mb-4">
                <BellRing size={28} className="text-gray-500" />
              </div>
              <p className="text-gray-400 font-medium">No upcoming reminders</p>
              <p className="text-gray-600 text-sm mt-1">You are all caught up!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {data?.upcomingReminders?.map(r => {
                const daysLeft = Math.ceil(
                  (new Date(r.reminderDate) - new Date()) / (1000 * 60 * 60 * 24)
                )
                const urgent = daysLeft <= 7
                return (
                  <div key={r.id} className="flex items-start gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] hover:border-primary-500/30 transition-all group">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${urgent ? 'bg-red-500/10 text-red-400' : 'bg-primary-500/10 text-primary-400'}`}>
                      <BellRing size={20} />
                    </div>
                    <div className="flex-1 min-w-0 pt-0.5">
                      <p className="font-semibold text-white truncate text-lg tracking-wide">{r.title}</p>
                      {r.description && <p className="text-sm text-gray-400 mt-1 line-clamp-1">{r.description}</p>}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${urgent ? 'bg-red-500/20 text-red-300 border border-red-500/30' : 'bg-primary-500/20 text-primary-300 border border-primary-500/30'}`}>
                        {daysLeft === 0 ? 'Due Today!' : `${daysLeft}d left`}
                      </span>
                      <p className="text-xs font-medium text-gray-500 mt-2">{format(new Date(r.reminderDate), 'MMM dd, yyyy')}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Profile Summary Widget */}
        <div className="glass-card rounded-[24px] p-8 border-white/5 flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-primary-600/20 to-transparent pointer-events-none" />
          
          <div className="relative mb-6 mt-4">
            <div className="absolute inset-0 bg-primary-500 blur-xl opacity-30"></div>
            <div className="w-24 h-24 rounded-[28px] bg-gradient-to-br from-violet-500 to-primary-600 flex items-center justify-center text-4xl font-extrabold text-white relative shadow-xl shadow-primary-500/30 border-2 border-white/10">
              {data?.userName?.charAt(0).toUpperCase()}
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-dark-800 flex items-center justify-center">
              <ShieldCheck className="text-green-400" size={18} />
            </div>
          </div>
          
          <h3 className="font-bold text-white text-2xl tracking-tight">{data?.userName}</h3>
          <p className="text-gray-400 text-sm mt-1">{data?.userEmail}</p>
          
          <div className="mt-8 pt-6 border-t border-white/5 w-full">
            <div className="flex items-center justify-center gap-2 text-sm font-medium text-green-400 bg-green-400/10 py-2.5 px-4 rounded-xl border border-green-400/20">
              <ShieldCheck size={18} />
              Vault is fully secured
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
