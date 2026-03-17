import Modal from './Modal'

export default function ConfirmDialog({
  isOpen,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Yes, Delete',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  isDestructive = true
}) {
  if (!isOpen) return null

  return (
    <Modal title={title} onClose={onCancel} maxWidth="max-w-sm">
      <div className="space-y-6">
        <p className="text-gray-300 text-sm">{message}</p>
        
        <div className="flex gap-3 pt-4 border-t border-white/5">
          <button 
            type="button" 
            onClick={onCancel} 
            className="btn-ghost flex-1"
          >
            {cancelText}
          </button>
          <button 
            type="button" 
            onClick={onConfirm} 
            className={`${isDestructive ? 'btn-danger' : 'btn-primary'} flex-1`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  )
}
