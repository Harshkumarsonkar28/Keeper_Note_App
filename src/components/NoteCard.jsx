import React, { useRef } from "react";

const NoteCard = ({ note, onDelete, onEdit }) => {
  const contentRef = useRef(null);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(note.content);
      const selection = window.getSelection();
      selection.removeAllRanges();

      const range = document.createRange();
      range.selectNodeContents(contentRef.current);
      selection.addRange(range);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <article className="bg-white rounded-lg p-4 shadow hover:shadow-md transition">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-lg text-slate-800">{note.title}</h3>
          <p className="text-xs text-slate-400">
            {new Date(note.createdAt).toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            className="text-xs px-2 py-1 border rounded-md text-red-600 border-red-200 hover:bg-red-50"
            onClick={() => onDelete(note.id)}
          >
            Delete
          </button>
          <button
            className="text-xs px-2 py-1 border rounded-md text-slate-600 border-slate-200 hover:bg-slate-50"
            onClick={handleCopy}
          >
            Copy
          </button>
          <button
            className="text-xs px-2 py-1 border rounded-md text-blue-600 border-blue-200 hover:bg-blue-50"
            onClick={onEdit}
          >
            Edit
          </button>
        </div>
      </div>
      <div className="mt-3 text-slate-700 whitespace-pre-wrap" ref={contentRef}>
        {note.content}
      </div>
    </article>
  );
};

export default NoteCard;
