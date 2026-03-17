import re

files_to_update = [
    r'c:\Users\Ankit\Desktop\gallery\frontend\src\pages\DocumentVaultPage.jsx',
    r'c:\Users\Ankit\Desktop\gallery\frontend\src\pages\NotesVaultPage.jsx',
    r'c:\Users\Ankit\Desktop\gallery\frontend\src\pages\PersonalInfoPage.jsx',
    r'c:\Users\Ankit\Desktop\gallery\frontend\src\pages\ReminderPage.jsx'
]

imports_to_add = [
    (r"import Modal from '../components/Modal'",
     "import Modal from '../components/Modal'\nimport ConfirmDialog from '../components/ConfirmDialog'")
]

for filepath in files_to_update:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Add import
    for old_import, new_import in imports_to_add:
        if new_import not in content:
            content = content.replace(old_import, new_import)

    # Add state
    if 'itemToDelete' not in content:
        if 'NotesVaultPage' in filepath or 'ReminderPage' in filepath or 'PersonalInfoPage' in filepath:
            content = re.sub(r'(  const \[loading, setLoading\] = useState\(true\))', r'\1\n  const [itemToDelete, setItemToDelete] = useState(null)', content, count=1)
        elif 'DocumentVaultPage' in filepath:
            content = re.sub(r'(  const \[search, setSearch\] = useState\(\'\'\))', r'\1\n  const [itemToDelete, setItemToDelete] = useState(null)', content, count=1)

    # Replace confirm() in handleDelete logic and create a separate action for it
    if 'DocumentVaultPage' in filepath:
        old_delete = r"""  const handleDelete = async \(doc\) => \{
    if \(!confirm\(`Permanently delete "\$\{doc\.title\}"\?`\)\) return
    try \{
      await deleteDocument\(doc\.id\)
      setDocs\(d => d\.filter\(x => x\.id !== doc\.id\)\)
      toast\.success\('Document deleted'\)
    \} catch \{ toast\.error\('Delete failed'\) \}
  \}"""
        new_delete = r"""  const handleDelete = async () => {
    if (!itemToDelete) return
    try {
      await deleteDocument(itemToDelete.id)
      setDocs(d => d.filter(x => x.id !== itemToDelete.id))
      toast.success('Document deleted')
    } catch { toast.error('Delete failed') }
    finally { setItemToDelete(null) }
  }"""
        content = re.sub(old_delete, new_delete, content)
        content = content.replace('onClick={() => handleDelete(doc)}', 'onClick={() => setItemToDelete(doc)}')

    elif 'NotesVaultPage' in filepath:
        old_delete = r"""  const handleDelete = async \(note\) => \{
    if \(!confirm\('Delete this secret note\?'\)\) return
    try \{
      await deleteNote\(note\.id\)
      setNotes\(n => n\.filter\(x => x\.id !== note\.id\)\)
      toast\.success\('Note shredded'\)
    \} catch \{ toast\.error\('Delete failed'\) \}
  \}"""
        new_delete = r"""  const handleDelete = async () => {
    if (!itemToDelete) return
    try {
      await deleteNote(itemToDelete.id)
      setNotes(n => n.filter(x => x.id !== itemToDelete.id))
      toast.success('Note shredded')
    } catch { toast.error('Delete failed') }
    finally { setItemToDelete(null) }
  }"""
        content = re.sub(old_delete, new_delete, content)
        content = content.replace('onClick={(e) => { e.stopPropagation(); handleDelete(note) }}', 'onClick={(e) => { e.stopPropagation(); setItemToDelete(note) }}')

    elif 'PersonalInfoPage' in filepath:
        old_delete = r"""  const handleDelete = async \(info\) => \{
    if \(!confirm\(`Delete "\$\{info\.title\}"\?`\)\) return
    try \{
      await deletePersonalInfo\(info\.id\)
      setInfos\(d => d\.filter\(x => x\.id !== info\.id\)\)
      toast\.success\('Info deleted'\)
    \} catch \{ toast\.error\('Delete failed'\) \}
  \}"""
        new_delete = r"""  const handleDelete = async () => {
    if (!itemToDelete) return
    try {
      await deletePersonalInfo(itemToDelete.id)
      setInfos(d => d.filter(x => x.id !== itemToDelete.id))
      toast.success('Info deleted')
    } catch { toast.error('Delete failed') }
    finally { setItemToDelete(null) }
  }"""
        content = re.sub(old_delete, new_delete, content)
        content = content.replace('onClick={() => handleDelete(info)}', 'onClick={() => setItemToDelete(info)}')

    elif 'ReminderPage' in filepath:
        old_delete = r"""  const handleDelete = async \(reminder\) => \{
    if \(!confirm\('Delete this reminder\?'\)\) return
    try \{
      await deleteReminder\(reminder\.id\)
      setReminders\(r => r\.filter\(x => x\.id !== reminder\.id\)\)
      toast\.success\('Reminder deleted'\)
    \} catch \{ toast\.error\('Delete failed'\) \}
  \}"""
        new_delete = r"""  const handleDelete = async () => {
    if (!itemToDelete) return
    try {
      await deleteReminder(itemToDelete.id)
      setReminders(r => r.filter(x => x.id !== itemToDelete.id))
      toast.success('Reminder deleted')
    } catch { toast.error('Delete failed') }
    finally { setItemToDelete(null) }
  }"""
        content = re.sub(old_delete, new_delete, content)
        content = content.replace('onClick={() => handleDelete(reminder)}', 'onClick={() => setItemToDelete(reminder)}')

    # Add ConfirmDialog HTML snippet before closing tag of outermost div
    confirm_dialog_html = """
      <ConfirmDialog 
        isOpen={!!itemToDelete}
        title="Confirm Deletion"
        message={`Are you sure you want to delete ${itemToDelete?.title ? `"${itemToDelete.title}"` : 'this item'}? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setItemToDelete(null)}
      />
    </div>"""
    
    if '<ConfirmDialog' not in content:
        content = re.sub(r'\n    </div>\n  \)\n\}\n$', '\n' + confirm_dialog_html + '\n  )\n}\n', content)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print("Updates applied.")
