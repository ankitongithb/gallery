import { useEffect, useState, useRef } from 'react'
import { useFab } from '../context/FabContext'
import { getDocuments, uploadDocument, updateDocument, deleteDocument } from '../api'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import Spinner from '../components/Spinner'
import toast from 'react-hot-toast'
import { UploadCloud, Trash2, Edit3, Search, FolderLock, X, Image as ImageIcon, Plus } from 'lucide-react'

const CATEGORIES = ['Aadhaar', 'PAN', 'Passport', 'Driving License', 'Certificate', 'Insurance', 'Other']

export default function DocumentVaultPage() {
  const [docs, setDocs] = useState([])
  
  const getImageUrl = (url) => {
    if (!url) return ''
    if (url.startsWith('http')) return url
    return `http://localhost:8080${url}`
  }

  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [search, setSearch] = useState('')
  const [itemToDelete, setItemToDelete] = useState(null)
  const [filterCat, setFilterCat] = useState('')
  const [previewDoc, setPreviewDoc] = useState(null)
  const [editDoc, setEditDoc] = useState(null)
  const [editForm, setEditForm] = useState({ title: '', category: '' })
  const [showUpload, setShowUpload] = useState(false)
  const [uploadForm, setUploadForm] = useState({ title: '', category: '' })
  const [file, setFile] = useState(null)
  const fileRef = useRef()
  const { setFab, hideFab } = useFab()

  useEffect(() => {
    setFab({
      show: true,
      onClick: () => setShowUpload(true),
      icon: Plus
    })
    return () => hideFab()
  }, [setFab, hideFab])

  const load = async () => {
    try { setDocs((await getDocuments()).data) }
    catch { toast.error('Failed to load documents') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!file) return toast.error('Please select a file')
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('title', uploadForm.title)
      fd.append('category', uploadForm.category)
      fd.append('file', file)
      const res = await uploadDocument(fd)
      setDocs(d => [...d, res.data])
      setShowUpload(false)
      setUploadForm({ title: '', category: '' })
      setFile(null)
      toast.success('Document securely added!')
    } catch { toast.error('Upload failed') }
    finally { setUploading(false) }
  }

  const handleEdit = async (e) => {
    e.preventDefault()
    try {
      const res = await updateDocument(editDoc.id, editForm)
      setDocs(d => d.map(x => x.id === editDoc.id ? res.data : x))
      setEditDoc(null)
      toast.success('Document updated!')
    } catch { toast.error('Update failed') }
  }

  const handleDelete = async () => {
    if (!itemToDelete) return
    try {
      await deleteDocument(itemToDelete.id)
      setDocs(d => d.filter(x => x.id !== itemToDelete.id))
      toast.success('Document deleted')
    } catch { toast.error('Delete failed') }
    finally { setItemToDelete(null) }
  }

  const filtered = docs.filter(d =>
    (!search || d.title.toLowerCase().includes(search.toLowerCase())) &&
    (!filterCat || d.category === filterCat)
  )

  if (loading) return <Spinner overlay />

  return (
    <div className="p-4 sm:p-6 lg:p-8 animate-fade-in pb-24 lg:pb-8 relative min-h-full">
      {/* Search Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">Document Vault</h1>
          <p className="text-gray-400 font-medium mt-1">Secure storage for your IDs and papers</p>
        </div>
        
        <div className="w-full sm:w-auto flex gap-3 flex-wrap sm:flex-nowrap">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} strokeWidth={2.5} />
            <input type="text" placeholder="Search files..." value={search}
              onChange={e => setSearch(e.target.value)} 
              className="w-full bg-white/[0.04] hover:bg-white/[0.06] border border-white/10 rounded-2xl pl-12 pr-4 py-3 sm:py-2.5 text-white placeholder-gray-500 focus:outline-none focus:bg-dark-900 focus:border-primary-500/50 transition-all shadow-inner" 
            />
          </div>
          <select value={filterCat} onChange={e => setFilterCat(e.target.value)} 
            className="w-full sm:w-auto bg-white/[0.04] hover:bg-white/[0.06] border border-white/10 rounded-2xl px-4 py-3 sm:py-2.5 text-white focus:outline-none focus:bg-dark-900 focus:border-primary-500/50 transition-all font-medium appearance-none cursor-pointer">
            <option value="" className="bg-dark-900">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c} className="bg-dark-900">{c}</option>)}
          </select>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24 px-4 glass-card rounded-[32px] border-white/5 mt-4">
          <div className="w-20 h-20 rounded-3xl bg-white/[0.03] border border-white/5 flex items-center justify-center mx-auto mb-6">
            <FolderLock size={32} className="text-gray-500" />
          </div>
          <p className="text-gray-400 text-xl font-bold tracking-wide">No documents found</p>
          <p className="text-gray-500 mt-2 max-w-sm mx-auto">Upload your driver's license, passport, or certificates to keep them secure.</p>
        </div>
      ) : (
        <div className="gallery-grid">
          {filtered.map(doc => (
            <div key={doc.id} 
              className="bg-dark-800/40 rounded-2xl sm:rounded-[24px] overflow-hidden group cursor-pointer relative shadow-lg border border-white/[0.02]"
              onClick={() => setPreviewDoc(doc)}>
                
              <div className="aspect-[4/5] sm:aspect-square bg-dark-900 relative overflow-hidden flex items-center justify-center">
                <img
                  src={getImageUrl(doc.imageUrl)}
                  alt={doc.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex' }}
                />
                <div className="hidden inset-0 absolute items-center justify-center bg-dark-900">
                  <ImageIcon size={48} className="text-white/10" strokeWidth={1} />
                </div>
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/20 to-transparent opacity-60 sm:opacity-0 sm:group-hover:opacity-80 transition-opacity duration-300" />
                
                {/* Actions (visible on hover or mobile) */}
                <div className="absolute top-3 right-3 flex gap-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:translate-y-[-10px] sm:group-hover:translate-y-0 transition-all duration-300 pointer-events-auto z-10"
                  onClick={e => e.stopPropagation()}>
                  <button onClick={() => { setEditDoc(doc); setEditForm({ title: doc.title, category: doc.category || '' }) }}
                    className="p-2 sm:p-2.5 bg-dark-800/80 hover:bg-primary-600 backdrop-blur-md rounded-xl transition-colors shadow-lg">
                    <Edit3 size={16} className="text-gray-300 hover:text-white" strokeWidth={2.5}/>
                  </button>
                  <button onClick={() => setItemToDelete(doc)}
                    className="p-2 sm:p-2.5 bg-dark-800/80 hover:bg-red-600 backdrop-blur-md rounded-xl transition-colors shadow-lg">
                    <Trash2 size={16} className="text-gray-300 hover:text-white" strokeWidth={2.5}/>
                  </button>
                </div>
              </div>
              
              {/* Image Info Footer */}
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 z-10 translate-y-0 sm:translate-y-2 sm:group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-dark-950 via-dark-950/80 to-transparent">
                <p className="text-sm sm:text-base font-semibold text-white truncate drop-shadow-md">{doc.title}</p>
                {doc.category && <span className="text-[10px] sm:text-xs font-bold text-primary-300 tracking-wider uppercase drop-shadow-md">{doc.category}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 
      <button onClick={() => setShowUpload(true)} className="fab">
        <Plus size={28} strokeWidth={2.5} />
      </button>
      */}

      {/* Upload/Edit Modals remain mostly identical in content, applying new styling patterns */}
      {showUpload && (
        <Modal title="Upload Secure Document" onClose={() => setShowUpload(false)}>
          <form onSubmit={handleUpload} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2.5 ml-1">Document Title</label>
              <input type="text" required value={uploadForm.title}
                onChange={e => setUploadForm(f => ({ ...f, title: e.target.value }))}
                placeholder="e.g. Passport Front Page" className="input-field py-3.5" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2.5 ml-1">Category</label>
              <select value={uploadForm.category}
                onChange={e => setUploadForm(f => ({ ...f, category: e.target.value }))} className="input-field py-3.5 bg-dark-900 appearance-none cursor-pointer">
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2.5 ml-1">File Image</label>
              <div
                className="border-2 border-dashed border-primary-500/20 bg-primary-500/[0.02] hover:bg-primary-500/[0.05] rounded-3xl p-8 text-center cursor-pointer transition-all hover:border-primary-500/50 group"
                onClick={() => fileRef.current.click()}>
                <input ref={fileRef} type="file" accept="image/*,.pdf" className="hidden"
                  onChange={e => setFile(e.target.files[0])} />
                {file ? (
                  <div className="flex flex-col items-center gap-3 text-primary-400">
                    <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center">
                      <ImageIcon size={24} />
                    </div>
                    <span className="text-sm font-semibold truncate max-w-[200px] bg-dark-900 px-3 py-1 rounded-full">{file.name}</span>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setFile(null) }}
                      className="text-xs text-red-400 hover:text-red-300 bg-red-500/10 px-3 py-1 rounded-full font-bold uppercase tracking-wider mt-2">
                      Remove
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-3xl bg-white/[0.03] group-hover:bg-primary-500/10 transition-colors flex items-center justify-center mx-auto mb-4">
                      <UploadCloud size={32} className="text-primary-500/70 group-hover:text-primary-400" />
                    </div>
                    <p className="text-white font-semibold">Tap to upload</p>
                    <p className="text-gray-500 text-xs mt-1">Images or PDFs up to 5MB</p>
                  </>
                )}
              </div>
            </div>
            <div className="flex gap-3 pt-4 border-t border-white/5 mt-6">
              <button type="button" onClick={() => setShowUpload(false)} className="btn-ghost flex-1">Cancel</button>
              <button type="submit" disabled={uploading} className="btn-primary flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl">
                {uploading ? <Spinner size="sm" /> : 'Secure Upload'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {editDoc && (
        <Modal title="Rename Document" onClose={() => setEditDoc(null)}>
          <form onSubmit={handleEdit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2.5 ml-1">Title</label>
              <input type="text" required value={editForm.title}
                onChange={e => setEditForm(f => ({ ...f, title: e.target.value }))} className="input-field py-3.5" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2.5 ml-1">Category</label>
              <select value={editForm.category}
                onChange={e => setEditForm(f => ({ ...f, category: e.target.value }))} className="input-field py-3.5 bg-dark-900">
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="flex gap-3 pt-4 border-t border-white/5 mt-6">
              <button type="button" onClick={() => setEditDoc(null)} className="btn-ghost flex-1">Cancel</button>
              <button type="submit" className="btn-primary flex-1 py-3.5 rounded-2xl">Save Changes</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Lightbox / Preview */}
      {previewDoc && (
        <div className="lightbox" onClick={(e) => e.target === e.currentTarget && setPreviewDoc(null)}>
          <button className="absolute top-4 sm:top-6 right-4 sm:right-6 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-colors"
            onClick={() => setPreviewDoc(null)}>
            <X size={24} />
          </button>
          
          <img
            src={getImageUrl(previewDoc.imageUrl)}
            alt={previewDoc.title}
            className="shadow-2xl shadow-black"
          />
          <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 glass-card px-6 py-4 rounded-3xl flex items-center gap-4 max-w-[90vw]">
            <div className="w-10 h-10 rounded-full bg-primary-600/20 flex items-center justify-center flex-shrink-0">
               <FolderLock size={20} className="text-primary-300" />
            </div>
            <div className="truncate">
              <p className="font-bold text-white text-lg truncate tracking-tight">{previewDoc.title}</p>
              <div className="flex items-center gap-2 mt-0.5">
                {previewDoc.category && <span className="tag !bg-primary-500/20 text-[10px]">{previewDoc.category}</span>}
                <span className="text-gray-400 text-xs font-medium">{new Date(previewDoc.uploadDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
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
