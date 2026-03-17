import { useEffect, useState } from 'react'
import { useFab } from '../context/FabContext'
import { getReminders, createReminder, updateReminder, deleteReminder } from '../api'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import Spinner from '../components/Spinner'
import toast from 'react-hot-toast'
import { Plus, BellRing, Edit3, Trash2, CalendarDays, Clock3 } from 'lucide-react'
import { format, isPast, isToday, differenceInDays } from 'date-fns'

function ReminderBadge({ date }) {
  if (!date) return null
  const d = new Date(date)
  if (isToday(d)) return <span className="inline-flex items-center gap-1.5 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase drop-shadow-md"><Clock3 size={12} strokeWidth={3} /> Due Today</span>
  if (isPast(d))  return <span className="inline-flex items-center gap-1.5 bg-red-500/10 border border-red-500/30 text-red-400 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase drop-shadow-md"><CalendarDays size={12} strokeWidth={3} /> Overdue</span>
  const days = differenceInDays(d, new Date())
  if (days <= 7)  return <span className="inline-flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/30 text-orange-400 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase drop-shadow-md"><CalendarDays size={12} strokeWidth={3} /> {days}d left</span>
  if (days <= 30) return <span className="inline-flex items-center gap-1.5 bg-primary-500/10 border border-primary-500/30 text-primary-300 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase drop-shadow-md"><CalendarDays size={12} strokeWidth={3} /> {days}d left</span>
  return <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-gray-400 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase"><CalendarDays size={12} strokeWidth={2.5} /> {days}d left</span>
}

const empty = { title: '', reminderDate: '', description: '' }

export default function ReminderPage() {
  const [reminders, setReminders] = useState([])
  const [loading, setLoading] = useState(true)
  const [itemToDelete, setItemToDelete] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState(empty)
  const { setFab, hideFab } = useFab()

  useEffect(() => {
    setFab({
      show: reminders.length > 0,
      onClick: openAdd,
      className: 'bg-gradient-to-br from-amber-500 to-orange-600 shadow-amber-600/30',
      icon: Plus
    })
    return () => hideFab()
  }, [setFab, hideFab, reminders.length])

  const load = async () => {
    try { setReminders((await getReminders()).data) }
    catch { toast.error('Failed to load reminders') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const openAdd = () => { setEditItem(null); setForm(empty); setShowModal(true) }
  const openEdit = (item) => {
    setEditItem(item)
    setForm({ title: item.title, reminderDate: item.reminderDate || '', description: item.description || '' })
    setShowModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editItem) {
        const res = await updateReminder(editItem.id, form)
        setReminders(r => r.map(x => x.id === editItem.id ? res.data : x))
        toast.success('Reminder updated!')
      } else {
        const res = await createReminder(form)
        setReminders(r => [...r, res.data].sort((a, b) => new Date(a.reminderDate) - new Date(b.reminderDate)))
        toast.success('Reminder set!')
      }
      setShowModal(false)
    } catch { toast.error('Failed to save') }
  }

  const handleDelete = async (item) => {
    if (!confirm(`Delete reminder for "${item.title}"?`)) return
    try {
      await deleteReminder(item.id)
      setReminders(r => r.filter(x => x.id !== item.id))
      toast.success('Reminder cleared')
    } catch { toast.error('Delete failed') }
  }

  if (loading) return <Spinner overlay />

  return (
    <div className="p-4 sm:p-6 lg:p-8 animate-fade-in pb-24 lg:pb-8 relative min-h-[80vh]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-10">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">Reminders</h1>
          <p className="text-gray-400 font-medium mt-1 text-lg">Never miss an expiry date again</p>
        </div>
      </div>

      {reminders.length === 0 ? (
        <div className="text-center py-24 px-4 glass-card rounded-[32px] border-white/5 mt-4">
          <div className="w-20 h-20 rounded-3xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-6">
            <BellRing size={32} className="text-amber-500" />
          </div>
          <p className="text-gray-300 text-xl font-bold tracking-wide">Ready for reminders</p>
          <p className="text-gray-500 mt-2 max-w-sm mx-auto font-medium">Add passports, licenses, insurance policies, or subscriptions.</p>
          <button onClick={openAdd} className="btn-primary mt-8 inline-flex items-center gap-2">
            <Plus size={18} strokeWidth={2.5}/> Create your first reminder
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {reminders.map(rem => {
            const overdue = rem.reminderDate && isPast(new Date(rem.reminderDate)) && !isToday(new Date(rem.reminderDate))
            const today = rem.reminderDate && isToday(new Date(rem.reminderDate))
            
            return (
              <div key={rem.id}
                   className={`glass-card rounded-[28px] p-6 sm:p-7 relative overflow-hidden group border-white/5
                     ${overdue ? 'bg-red-500/[0.03] border-red-500/20 shadow-lg shadow-red-500/10' : ''}
                     ${today ? 'bg-yellow-500/[0.03] border-yellow-500/20 shadow-lg shadow-yellow-500/10' : ''}`}>
                
                {/* Glow behind icon */}
                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity
                  ${overdue ? 'bg-red-500' : today ? 'bg-yellow-500' : 'bg-primary-500'}`} />

                <div className="flex gap-5 sm:gap-6 relative z-10">
                  <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center flex-shrink-0 shadow-lg border
                    ${overdue ? 'bg-red-500/20 border-red-500/30' : today ? 'bg-yellow-500/20 border-yellow-500/30' : 'bg-primary-500/20 border-primary-500/30'}`}>
                    <BellRing size={24} className={overdue ? 'text-red-400' : today ? 'text-yellow-400' : 'text-primary-400'} strokeWidth={2} />
                  </div>
                  
                  <div className="flex-1 min-w-0 pr-12">
                     <p className="font-extrabold text-white text-xl truncate tracking-tight mb-2 pr-4">{rem.title}</p>
                     
                     <div className="mb-4">
                       <ReminderBadge date={rem.reminderDate} />
                     </div>
                     
                     {rem.description && (
                       <p className="text-sm font-medium text-gray-400 leading-relaxed line-clamp-2">{rem.description}</p>
                     )}
                     
                     <div className="mt-5 pt-5 border-t border-white/5 flex items-center gap-2 text-sm font-bold tracking-wide uppercase text-gray-500">
                       {rem.reminderDate && (
                         <>
                           <CalendarDays size={16} strokeWidth={2.5}/>
                           {format(new Date(rem.reminderDate), 'MMMM dd, yyyy')}
                         </>
                       )}
                     </div>
                  </div>
                </div>

                <div className="absolute top-6 right-6 flex flex-col gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:translate-x-2 sm:group-hover:translate-x-0 transition-all z-20">
                  <button onClick={() => openEdit(rem)}
                    className="p-2.5 bg-dark-800/80 hover:bg-primary-600 backdrop-blur-md rounded-xl transition-colors shadow-lg border border-white/5">
                    <Edit3 size={16} className="text-gray-300 hover:text-white" strokeWidth={2.5}/>
                  </button>
                  <button onClick={() => handleDelete(rem)}
                    className="p-2.5 bg-dark-800/80 hover:bg-red-600 backdrop-blur-md rounded-xl transition-colors shadow-lg border border-white/5">
                    <Trash2 size={16} className="text-gray-300 hover:text-white" strokeWidth={2.5}/>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* 
      {reminders.length > 0 && (
        <button onClick={openAdd} className="fab bg-gradient-to-br from-amber-500 to-orange-600 shadow-amber-600/30">
          <Plus size={28} strokeWidth={2.5} />
        </button>
      )}
      */}

      {showModal && (
        <Modal title={editItem ? 'Edit Reminder' : 'Set New Reminder'} onClose={() => setShowModal(false)}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative group/field">
              <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2.5 ml-1 group-focus-within/field:text-primary-300 transition-colors">
                <BellRing size={12} strokeWidth={3} />
                Reminder Title
              </label>
              <input type="text" required value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                placeholder="e.g. Passport Expiry" 
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-3.5 text-lg font-bold text-white placeholder-gray-600 focus:outline-none focus:bg-white/[0.05] focus:border-primary-500/40 transition-all shadow-inner" />
            </div>

            <div className="relative group/field">
              <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2.5 ml-1 group-focus-within/field:text-primary-300 transition-colors">
                <CalendarDays size={12} strokeWidth={3} />
                Due Date
              </label>
              <div className="relative">
                <input type="date" required value={form.reminderDate}
                  onChange={e => setForm(f => ({ ...f, reminderDate: e.target.value }))}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-3.5 text-white font-bold tracking-wider focus:outline-none focus:bg-white/[0.05] focus:border-primary-500/40 transition-all shadow-inner appearance-none inventory-date-input" 
                  style={{ colorScheme: 'dark' }} />
              </div>
            </div>

            <div className="relative group/field">
              <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2.5 ml-1 group-focus-within/field:text-primary-300 transition-colors">
                <Clock3 size={12} strokeWidth={3} />
                Additional Notes
              </label>
              <textarea rows={3} value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                placeholder="Optional details or instructions..." 
                className="w-full bg-white/[0.02] border border-white/5 rounded-2xl p-5 text-white text-base leading-relaxed placeholder-gray-600 focus:outline-none focus:bg-white/[0.04] focus:border-primary-500/30 transition-all resize-none shadow-inner" />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-white/5 mt-8">
              <button type="button" onClick={() => setShowModal(false)} className="btn-ghost order-2 sm:order-1 px-8 py-4">Cancel</button>
              <button type="submit" className="btn-primary order-1 sm:order-2 flex-1 py-4 rounded-full text-lg tracking-wide shadow-xl shadow-amber-500/20 active:scale-95 transition-all bg-gradient-to-br from-amber-500 to-orange-600 border-none">
                {editItem ? 'Update Reminder' : 'Set Vault Reminder'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      <ConfirmDialog 
        isOpen={!!itemToDelete}
        title="Confirm Deletion"
        message={`Are you sure you want to delete ${itemToDelete?.title ? `"${itemToDelete.title}"` : 'this item'}? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  )
}
