
import { useEffect, useState } from 'react'
import Header from './components/Header'
import NoteInput from './components/NoteInput'
import NoteList from './components/NoteList'

function App() {
  
  const [editingnotes ,setEditingNotes] = useState(null)
  const [notes,setNotes] = useState(()=>{

    try {
      return JSON.parse(localStorage.getItem('keeper-notes')) || []
    } catch (error) {
      return []
    }
  })

  useEffect(()=>{
    localStorage.setItem('keeper-notes',JSON.stringify(notes))
  },[notes])

  const addnote = (note)=>{
  if(editingnotes){
    setNotes(notes.map(item => item.id === editingnotes.id ? {...item,...note}:item))
    setEditingNotes(null)
  }
  else{
    setNotes([...notes,note])
  }

  }

  const deletenote = (id)=>{
 setNotes(prev => prev.filter(item => item.id !== id))
  }

  const startEdit = (note)=>{
    setEditingNotes(note)
  }
  return (
    <>
   <div className='min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 p-6 md:p-10'>
    <div className='max-w-4xl mx-auto'>
      <Header/>
      <NoteInput onAdd = {addnote} editingNote = {editingnotes}/>
      <NoteList notes = {notes} onDelete = {deletenote} onEdit= {startEdit} />
    </div>
   </div>
    </>
  )
}

export default App
