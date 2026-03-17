import { useEffect, useState } from 'react'
import { getClothingSize, saveClothingSize } from '../api'
import Spinner from '../components/Spinner'
import toast from 'react-hot-toast'
import { Scissors, CheckCircle, Save } from 'lucide-react'

const FIELDS = {
  'Top Wear': [
    { key: 'shirtSize',   label: 'Shirt Size',   placeholder: 'e.g. L, XL' },
    { key: 'tShirtSize',  label: 'T-Shirt Size',  placeholder: 'e.g. M, L' },
    { key: 'jacketSize',  label: 'Jacket Size',   placeholder: 'e.g. L, 42' },
  ],
  'Bottom Wear': [
    { key: 'pantWaist',   label: 'Pant Waist',   placeholder: 'e.g. 32"' },
    { key: 'pantLength',  label: 'Pant Length',   placeholder: 'e.g. 30"' },
    { key: 'jeansSize',   label: 'Jeans Size',    placeholder: 'e.g. 32' },
  ],
  'Footwear': [
    { key: 'shoeSize',    label: 'Shoe Size',     placeholder: 'e.g. UK 9, EU 43' },
    { key: 'slipperSize', label: 'Slipper Size',  placeholder: 'e.g. UK 8' },
  ],
  'Accessories': [
    { key: 'beltSize',    label: 'Belt Size',     placeholder: 'e.g. 34"' },
    { key: 'capSize',     label: 'Cap Size',      placeholder: 'e.g. M, L' },
  ],
}

const emptyForm = {
  shirtSize: '', tShirtSize: '', jacketSize: '',
  pantWaist: '', pantLength: '', jeansSize: '',
  shoeSize: '', slipperSize: '', beltSize: '', capSize: ''
}

export default function ClothingSizePage() {
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    getClothingSize()
      .then(r => { if (r.data) setForm({ ...emptyForm, ...r.data }) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await saveClothingSize(form)
      setForm({ ...emptyForm, ...res.data })
      toast.success('Sizes successfully updated!', { icon: '👗' })
    } catch { toast.error('Failed to save') }
    finally { setSaving(false) }
  }

  if (loading) return <Spinner overlay />

  return (
    <div className="p-4 sm:p-6 lg:p-8 animate-fade-in max-w-4xl mx-auto pb-24 lg:pb-8">
      {/* Header */}
      <div className="flex items-start sm:items-center gap-5 mb-10 flex-col sm:flex-row">
        <div className="relative">
          <div className="absolute inset-0 bg-pink-500 blur-xl opacity-30"></div>
          <div className="w-16 h-16 rounded-[24px] bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center relative shadow-xl shadow-pink-500/30 border border-white/10">
            <Scissors size={28} className="text-white" strokeWidth={2} />
          </div>
        </div>
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">Style & Sizes</h1>
          <p className="text-gray-400 font-medium mt-1 text-lg">Your universal sizing profile</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6 sm:space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {Object.entries(FIELDS).map(([section, fields]) => (
            <div key={section} className="glass-card rounded-[32px] p-6 sm:p-8 border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 rounded-full blur-3xl group-hover:bg-primary-500/10 transition-colors pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className="w-2 h-8 rounded-full bg-gradient-to-b from-primary-400 to-violet-500 shadow-lg shadow-primary-500/50" />
                <h2 className="text-xl font-bold text-white tracking-wide">{section}</h2>
              </div>
              
              <div className="space-y-5 relative z-10">
                {fields.map(({ key, label, placeholder }) => {
                  const hasValue = form[key] && form[key].trim().length > 0;
                  return (
                    <div key={key} className="relative">
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 pl-1 flex items-center justify-between">
                        {label}
                        {hasValue && <CheckCircle size={14} className="text-green-500" strokeWidth={3} />}
                      </label>
                      <input
                        type="text"
                        value={form[key] || ''}
                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                        placeholder={placeholder}
                        className={`input-field py-4 px-5 text-lg font-medium transition-all duration-300 ${hasValue ? 'bg-dark-800 border-primary-500/30' : 'bg-dark-900/50 hover:bg-dark-800/50'}`}
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-6 sm:pt-10 flex justify-end sticky z-10">
          <button 
            type="submit" 
            disabled={saving} 
            className="w-full sm:w-auto btn-primary flex items-center justify-center gap-3 py-4 sm:py-5 px-8 rounded-2xl sm:rounded-[24px] text-lg sm:text-xl shadow-[0_0_40px_-10px_rgba(99,102,241,0.5)] hover:shadow-[0_0_60px_-15px_rgba(99,102,241,0.7)] group"
          >
            {saving ? <Spinner size="md" /> : (
              <>
                <Save size={24} strokeWidth={2.5} className="group-hover:scale-110 transition-transform" />
                <span className="tracking-wide">Save All Measurements</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
