import { useEffect, useState } from 'react'
import { useFab } from '../context/FabContext'
import { getNotes, createNote, updateNote, deleteNote } from '../api'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import Spinner from '../components/Spinner'
import toast from 'react-hot-toast'
import { Search, Plus, StickyNote, Edit3, Trash2 } from 'lucide-react'
import { format } from 'date-fns'

const NOTE_COLORS = [
  'from-indigo-600/20 to-purple-600/10 border-indigo-500/20',
  'from-blue-600/20 to-cyan-600/10 border-blue-500/20',
  'from-violet-600/20 to-fuchsia-600/10 border-violet-500/20',
  'from-emerald-600/20 to-teal-600/10 border-emerald-500/20',
  'from-amber-600/20 to-orange-600/10 border-amber-500/20',
]

export default function NotesVaultPage() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [itemToDelete, setItemToDelete] = useState(null)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editNote, setEditNote] = useState(null)
  const [form, setForm] = useState({ title: '', description: '' })
  const { setFab, hideFab } = useFab()

  useEffect(() => {
    setFab({
      show: true,
      onClick: openAdd,
      className: 'bg-gradient-to-br from-amber-500 to-orange-600 shadow-amber-600/30',
      icon: Plus
    })
    return () => hideFab()
  }, [setFab, hideFab])

  const load = async () => {
    try { setNotes((await getNotes()).data) }
    catch { toast.error('Failed to load notes') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const openAdd = () => {
    setEditNote(null)
    setForm({ title: '', description: '' })
    setShowModal(true)
  }

  const openEdit = (note) => {
    setEditNote(note)
    setForm({ title: note.title, description: note.description || '' })
    setShowModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editNote) {
        const res = await updateNote(editNote.id, form)
        setNotes(n => n.map(x => x.id === editNote.id ? res.data : x))
        toast.success('Note updated!')
      } else {
        const res = await createNote(form)
        setNotes(n => [res.data, ...n])
        toast.success('Note securely saved!')
      }
      setShowModal(false)
    } catch { toast.error('Failed to save note') }
  }

  const handleDelete = async (note) => {
    if (!confirm(`Permanently delete "${note.title}"?`)) return
    try {
      await deleteNote(note.id)
      setNotes(n => n.filter(x => x.id !== note.id))
      toast.success('Note deleted')
    } catch { toast.error('Delete failed') }
  }

  const filtered = notes.filter(n =>
    !search || n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.description?.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <Spinner overlay />

  return (
    <div className="p-4 sm:p-6 lg:p-8 animate-fade-in relative min-h-full pb-24 lg:pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">Secret Notes</h1>
          <p className="text-gray-400 font-medium mt-1">Private space for your thoughts</p>
        </div>
        
        <div className="w-full sm:w-auto">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} strokeWidth={2.5} />
            <input type="text" placeholder="Search notes..." value={search}
              onChange={e => setSearch(e.target.value)} 
              className="w-full bg-white/[0.04] hover:bg-white/[0.06] border border-white/10 rounded-2xl pl-12 pr-4 py-3 sm:py-2.5 text-white placeholder-gray-500 focus:outline-none focus:bg-dark-900 focus:border-primary-500/50 transition-all shadow-inner" 
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-24 px-4 glass-card rounded-[32px] border-white/5 mt-4">
          <div className="w-20 h-20 rounded-3xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-6">
            <StickyNote size={32} className="text-amber-500" />
          </div>
          <p className="text-gray-300 text-xl font-bold tracking-wide">No notes yet</p>
          <p className="text-gray-500 mt-2 max-w-sm mx-auto font-medium">Write down passwords, secret codes, or private journal entries.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((note, i) => (
            <div
              key={note.id}
              className={`bg-gradient-to-br ${NOTE_COLORS[i % NOTE_COLORS.length]} border rounded-[24px] p-6 lg:p-7 relative group shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col h-64 sm:h-72`}
              onClick={() => openEdit(note)}
            >
              <div className="absolute top-4 right-4 flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <button onClick={(e) => { e.stopPropagation(); setItemToDelete(note) }}
                  className="p-2 bg-red-500/20 border border-red-500/30 rounded-xl hover:bg-red-500/40 transition-colors">
                  <Trash2 size={14} className="text-red-300" strokeWidth={2.5} />
                </button>
              </div>

              <div className="flex items-start gap-3 mb-4 pr-12">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 backdrop-blur-md">
                  <StickyNote size={18} className="text-white" strokeWidth={2} />
                </div>
                <h3 className="font-bold text-white text-lg sm:text-xl leading-tight pt-1.5 line-clamp-2 tracking-tight">{note.title}</h3>
              </div>

              {note.description && (
                <p className="text-gray-300 font-medium text-sm sm:text-base leading-relaxed line-clamp-5 flex-1 break-words">
                  {note.description}
                </p>
              )}

              {note.createdAt && (
                <div className="mt-4 pt-4 border-t border-white/10 flex items-center">
                  <p className="text-xs font-bold tracking-wider text-gray-400 uppercase">
                    {format(new Date(note.createdAt), 'MMM dd, yyyy')}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 
      <button onClick={openAdd} className="fab bg-gradient-to-br from-amber-500 to-orange-600 shadow-amber-600/30">
        <Plus size={28} strokeWidth={2.5} />
      </button>
      */}

      {showModal && (
        <Modal title={editNote ? 'Edit Secret Note' : 'New Secret Note'} onClose={() => setShowModal(false)} maxWidth="max-w-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative group/field">
              <label className="flex items-center gap-2 text-[10px] font-bold text-primary-400 uppercase tracking-[0.2em] mb-3 ml-1 group-focus-within/field:text-primary-300 transition-colors">
                <Plus size={12} strokeWidth={3} />
                Note Subject
              </label>
              <input type="text" required value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                placeholder="Give your note a title..." 
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-4 text-xl font-bold text-white placeholder-gray-600 focus:outline-none focus:bg-white/[0.05] focus:border-primary-500/40 transition-all shadow-inner" />
            </div>

            <div className="relative group/field">
              <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-3 ml-1 group-focus-within/field:text-primary-300 transition-colors">
                <StickyNote size={12} strokeWidth={3} />
                Note Content
              </label>
              <div className="relative">
                <textarea rows={10} value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Tap here to start writing your private note..."
                  className="w-full bg-white/[0.02] border border-white/5 rounded-2xl p-5 text-white text-base leading-relaxed placeholder-gray-600 focus:outline-none focus:bg-white/[0.04] focus:border-primary-500/30 transition-all resize-none shadow-inner" />
                <div className="absolute bottom-4 right-5 flex items-center gap-2 px-3 py-1 rounded-lg bg-dark-900/50 border border-white/5 backdrop-blur-md">
                   <div className={`w-1.5 h-1.5 rounded-full ${form.description.length > 0 ? 'bg-primary-500 animate-pulse' : 'bg-gray-600'}`} />
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{form.description.length} Characters</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-white/5 mt-8">
              <button type="button" onClick={() => setShowModal(false)} className="btn-ghost order-2 sm:order-1 px-8 py-4">Cancel</button>
              <button type="submit" className="btn-primary order-1 sm:order-2 flex-1 py-4 rounded-2xl text-lg tracking-wide shadow-xl shadow-primary-500/20 active:scale-95 transition-all">
                {editNote ? 'Save Changes' : 'Securely Save Note'}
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
