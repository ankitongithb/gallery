import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { updateProfile } from '../api'
import toast from 'react-hot-toast'
import { UserCircle, PenLine, Save, Mail, CalendarDays, ShieldCheck, Asterisk } from 'lucide-react'
import Spinner from '../components/Spinner'

export default function ProfilePage() {
  const { user, updateUser } = useAuth()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user?.name || '')
  const [saving, setSaving] = useState(false)

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await updateProfile({ name })
      updateUser({ name })
      setEditing(false)
      toast.success('Profile effortlessly updated!')
    } catch { toast.error('Failed to update') }
    finally { setSaving(false) }
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 animate-fade-in max-w-4xl mx-auto pb-24 lg:pb-8 relative">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-8">My Profile</h1>

      {/* Avatar Showcase */}
      <div className="glass-card rounded-[40px] p-8 sm:p-12 mb-8 flex flex-col sm:flex-row shadow-2xl items-center sm:items-start gap-8 relative overflow-hidden group">
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-primary-600/20 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative">
          <div className="absolute inset-0 bg-primary-500 blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-[32px] bg-gradient-to-br from-violet-500 to-primary-600 flex items-center justify-center text-5xl sm:text-6xl font-extrabold text-white shadow-2xl shadow-primary-500/50 border-[3px] border-white/10 relative z-10">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-dark-800 rounded-[14px] flex items-center justify-center relative z-20 border-[3px] border-dark-950">
             <ShieldCheck size={24} className="text-green-400" strokeWidth={2.5}/>
          </div>
        </div>
        
        <div className="text-center sm:text-left pt-2 sm:pt-4 relative z-10 flex-1 w-full">
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">{user?.name}</h2>
          <p className="text-primary-300 font-medium text-lg mt-2">{user?.email}</p>
          
          <div className="inline-flex mt-6 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-xl text-green-400 font-bold uppercase tracking-widest text-xs gap-2 items-center">
            <ShieldCheck size={16} strokeWidth={2.5}/> Vault Fully Secured
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Account Details */}
        <div className="glass-card rounded-[32px] p-6 sm:p-8 border-white/5">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
           <div className="flex items-center gap-3">
             <UserCircle className="text-primary-400" size={24} strokeWidth={2}/>
             <h3 className="text-xl font-bold text-white tracking-wide">Account Identity</h3>
           </div>
            {!editing && (
              <button onClick={() => setEditing(true)} 
                className="bg-white/5 hover:bg-white/10 border border-white/5 text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors">
                <PenLine size={16} /> Edit Info
              </button>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 pr-4 flex items-center justify-between">
                Full Legal Name
                {editing && <span className="text-primary-400">(Editing)</span>}
              </label>
              {editing ? (
                <form onSubmit={handleSave} className="flex flex-col sm:flex-row gap-3">
                  <input type="text" value={name} onChange={e => setName(e.target.value)}
                    className="input-field py-4 font-bold text-lg flex-1 bg-dark-900 border-primary-500/50" required 
                    autoFocus
                  />
                  <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                    <button type="button" onClick={() => { setEditing(false); setName(user?.name) }}
                      className="btn-ghost px-6 py-4 flex-1 sm:flex-auto">Cancel</button>
                    <button type="submit" disabled={saving}
                      className="btn-primary py-4 px-6 flex items-center justify-center gap-2 flex-1 sm:flex-auto rounded-2xl group">
                      {saving ? <Spinner size="sm" /> : <><Save size={18} className="group-hover:scale-110 transition-transform" /> Save</>}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="bg-white/[0.03] border border-white/5 rounded-2xl py-4 px-5 text-white font-semibold text-lg hover:bg-white/[0.05] transition-colors">{user?.name}</div>
              )}
            </div>

            <div className="pt-2">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Mail size={14} /> Registered Email
              </label>
              <div className="flex items-center justify-between bg-dark-900 py-4 px-5 rounded-2xl border border-white/5 opacity-70">
                <span className="text-gray-300 font-medium text-lg tracking-wide">{user?.email}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 bg-white/5 px-2 py-1 rounded-md">Fixed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Security & Access */}
        <div className="glass-card rounded-[32px] p-6 sm:p-8 border-white/5">
           <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/5">
             <ShieldCheck className="text-primary-400" size={24} strokeWidth={2}/>
             <h3 className="text-xl font-bold text-white tracking-wide">Security & Access</h3>
           </div>
           
           <div className="space-y-6 relative z-10">
             <div className="bg-primary-500/10 border border-primary-500/20 rounded-[24px] p-6 flex items-start gap-4">
               <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center flex-shrink-0 text-primary-400">
                 <Asterisk size={20} strokeWidth={3} />
               </div>
               <div>
                  <h4 className="font-bold text-white text-lg tracking-wide">Military Grade Crypto</h4>
                  <p className="text-gray-400 text-sm mt-1.5 leading-relaxed font-medium">Your password is securely hashed via BCrypt, and all access is protected by rotating JSON Web Tokens.</p>
               </div>
             </div>

             <div className="bg-white/[0.03] border border-white/5 rounded-[24px] p-6 flex items-start gap-4 hover:bg-white/[0.05] transition-colors">
               <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-gray-300">
                 <CalendarDays size={20} />
               </div>
               <div>
                  <h4 className="font-bold text-white text-lg tracking-wide">Session Management</h4>
                  <p className="text-gray-400 text-sm mt-1.5 leading-relaxed">Your secure session automatically expires after 24 hours of inactivity to protect your personal vault.</p>
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  )
}
