import React from "react";
import NoteCard from './NoteCard'
const NoteList =({notes ,onDelete ,onEdit})=>{

    if(!notes || notes.length === 0){
        return(
            <div className="text-center text-slate-500 mt-6">
                No notes yet - create one above.
            </div>
        )
    }
    return(
        <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map(note=>(
            <NoteCard key={note.id} note = {note} onDelete = {onDelete} onEdit={()=>onEdit(note)}/>
        ))}
        </div>
        </>
    )
}
export default NoteList