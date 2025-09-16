import React, { useEffect, useState } from 'react'

const NoteInput = ({onAdd, editingNote}) => {

  const [title,setTitle] = useState('');
  const [content,setContent] = useState('');
  const [alert,setAlert] = useState('');

useEffect(()=>{
  if(editingNote){
    setTitle(editingNote.title)
    setContent(editingNote.content)
  }
  else{
    setTitle('')
    setContent('')
  }
},[editingNote])

  const handleAdd = ()=>{
    if(!title.trim() && !content.trim()){
      setAlert('Please add a title or some content before Clicking Add')
      return;
    }

    const note = {
      id: editingNote ? editingNote.id : Date.now(),
      title: title.trim(),
      content : content.trim(),
      createdAt:  editingNote ? editingNote.createdAt : new Date().toISOString(),
    }
    onAdd(note)
    setTitle('')
    setContent('')
    setAlert('')
  }

  return (
    <section className='bg-white p-4 rounded-lg shadow-sm mb-6 '>
      <div className='flex flex-col md:flex-row gap-4 '>
        <input placeholder='Title' value={title} onChange={(e)=>setTitle(e.target.value)} type='text' className='flex-1 border border-slate-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200 '/>
        <input placeholder='Write Your Notes Here..' value={content} onChange={(e)=>setContent(e.target.value)} type='text' className='flex-2 border border-slate-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200 resize-none'/>

        <div className='flex items-start'>
            <button onClick={handleAdd} className='bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md shadow'>{editingNote ? 'Update' : 'Add'}</button>
        </div>
      </div>

      {alert && (
        <div className='mt-3 text-sm text-red-700 bg-red-50 border border-red-100 rounded p-2'>
          {alert}
        </div>
      )}
    </section>
  )
}

export default NoteInput
