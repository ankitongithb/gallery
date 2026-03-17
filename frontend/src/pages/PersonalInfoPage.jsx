import { useEffect, useState } from 'react'
import { useFab } from '../context/FabContext'
import { getPersonalInfo, createPersonalInfo, updatePersonalInfo, deletePersonalInfo } from '../api'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import Spinner from '../components/Spinner'
import toast from 'react-hot-toast'
import { Plus, UserCircle, Edit3, Trash2, Search, ArrowRight, ShieldCheck } from 'lucide-react'

const SUGGESTIONS = [
  'Blood Group', 'Emergency Contact', 'Insurance Policy No.',
  'Bank IFSC Code', 'Medical Allergy', 'Passport No.', 'PAN No.',
  'Vehicle No.', 'Voter ID', 'Employee ID'
]

export default function PersonalInfoPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [itemToDelete, setItemToDelete] = useState(null)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState({ label: '', value: '' })
  const { setFab, hideFab } = useFab()

  useEffect(() => {
    setFab({
      show: true,
      onClick: openAdd,
      className: 'bg-gradient-to-br from-teal-500 to-emerald-600 shadow-teal-600/30',
      icon: Plus
    })
    return () => hideFab()
  }, [setFab, hideFab])

  const load = async () => {
    try { setItems((await getPersonalInfo()).data) }
    catch { toast.error('Failed to load') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const openAdd = () => { setEditItem(null); setForm({ label: '', value: '' }); setShowModal(true) }
  const openEdit = (item) => { setEditItem(item); setForm({ label: item.label, value: item.value }); setShowModal(true) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editItem) {
        const res = await updatePersonalInfo(editItem.id, form)
        setItems(i => i.map(x => x.id === editItem.id ? res.data : x))
        toast.success('Information updated!')
      } else {
        const res = await createPersonalInfo(form)
        setItems(i => [...i, res.data])
        toast.success('Information securely added!')
      }
      setShowModal(false)
    } catch { toast.error('Failed to save') }
  }

  const handleDelete = async (item) => {
    if (!confirm(`Permanently delete "${item.label}"?`)) return
    try {
      await deletePersonalInfo(item.id)
      setItems(i => i.filter(x => x.id !== item.id))
      toast.success('Information deleted')
    } catch { toast.error('Delete failed') }
  }

  const filtered = items.filter(i =>
    !search || i.label.toLowerCase().includes(search.toLowerCase()) ||
    i.value.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <Spinner overlay />

  return (
    <div className="p-4 sm:p-6 lg:p-8 animate-fade-in pb-24 lg:pb-8 relative min-h-[80vh]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">Personal Info</h1>
          <p className="text-gray-400 font-medium mt-1 text-lg">Your deepest IDs and records securely stored</p>
        </div>
        
        <div className="w-full sm:w-auto">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} strokeWidth={2.5} />
            <input type="text" placeholder="Search records..." value={search}
              onChange={e => setSearch(e.target.value)} 
              className="w-full bg-white/[0.04] hover:bg-white/[0.06] border border-white/10 rounded-2xl pl-12 pr-4 py-3 sm:py-2.5 text-white placeholder-gray-500 focus:outline-none focus:bg-dark-900 focus:border-primary-500/50 transition-all shadow-inner" 
            />
          </div>
        </div>
      </div>

      {items.length === 0 && (
        <div className="mb-8">
          <p className="text-xs font-bold tracking-widest text-primary-400 uppercase mb-4 ml-1 flex items-center gap-2">
            <ShieldCheck size={16} /> Quick Add Suggestions
          </p>
          <div className="flex flex-wrap gap-2.5">
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => { setForm({ label: s, value: '' }); setShowModal(true) }}
                className="bg-white/[0.03] hover:bg-primary-500/20 border border-white/5 hover:border-primary-500/30 text-gray-300 hover:text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-all group flex items-center gap-2">
                <Plus size={16} className="text-primary-400 group-hover:scale-125 transition-transform" />
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-24 px-4 glass-card rounded-[32px] border-white/5 mt-4">
          <div className="w-20 h-20 rounded-3xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mx-auto mb-6">
            <UserCircle size={32} className="text-teal-500" />
          </div>
          <p className="text-gray-300 text-xl font-bold tracking-wide">No personal records</p>
          <p className="text-gray-500 mt-2 max-w-sm mx-auto font-medium">Add emergency contacts or important ID numbers above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {filtered.map((item) => (
            <div key={item.id} className="glass-card rounded-[24px] p-6 border-white/5 hover:bg-white/[0.04] transition-all group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />
               
               <div className="absolute top-4 right-4 flex gap-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                 <button onClick={() => openEdit(item)}
                   className="p-2 bg-white/5 hover:bg-primary-500/50 backdrop-blur-md rounded-xl transition-colors">
                   <Edit3 size={16} className="text-gray-300 hover:text-white" strokeWidth={2.5}/>
                 </button>
                 <button onClick={() => handleDelete(item)}
                   className="p-2 bg-white/5 hover:bg-red-500/50 backdrop-blur-md rounded-xl transition-colors">
                   <Trash2 size={16} className="text-gray-300 hover:text-white" strokeWidth={2.5}/>
                 </button>
               </div>

               <p className="text-xs font-bold text-primary-400 uppercase tracking-widest mb-2 pr-20 truncate">{item.label}</p>
               <p className="text-xl font-bold text-white tracking-wide break-words pr-4">{item.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* 
      <button onClick={openAdd} className="fab bg-gradient-to-br from-teal-500 to-emerald-600 shadow-teal-600/30">
        <Plus size={28} strokeWidth={2.5} />
      </button>
      */}

      {showModal && (
        <Modal title={editItem ? 'Edit Record' : 'Secure New Record'} onClose={() => setShowModal(false)}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2.5 ml-1">Field Name / Label</label>
              <input type="text" required value={form.label}
                onChange={e => setForm(f => ({ ...f, label: e.target.value }))}
                placeholder="e.g. Passport Number" className="input-field py-4 font-medium" list="label-suggestions" />
              <datalist id="label-suggestions">
                {SUGGESTIONS.map(s => <option key={s} value={s} />)}
              </datalist>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2.5 ml-1">Secret Value</label>
              <input type="text" required value={form.value}
                onChange={e => setForm(f => ({ ...f, value: e.target.value }))}
                placeholder="e.g. A1234567" className="input-field py-4 font-bold tracking-wide" />
            </div>
            <div className="flex gap-3 pt-6 border-t border-white/5 mt-8">
              <button type="button" onClick={() => setShowModal(false)} className="btn-ghost px-6">Cancel</button>
              <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl group">
                <span className="tracking-wide">{editItem ? 'Save Record' : 'Add to Vault'}</span>
                {!editItem && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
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
