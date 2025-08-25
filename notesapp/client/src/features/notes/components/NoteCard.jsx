import { Link } from "react-router-dom";

export default function NoteCard({ note, onDelete, onTogglePin }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow border">
      <div className="flex justify-between">
        <h3 className="font-semibold text-lg">{note.title}</h3>
        <div className="flex gap-2">
          <button className="text-sm underline" onClick={()=>onTogglePin(note)}>{note.pinned ? "Unpin" : "Pin"}</button>
          <button className="text-sm text-red-600 underline" onClick={()=>onDelete(note._id)}>Delete</button>
        </div>
      </div>
      <p className="text-sm text-gray-600 mt-1 line-clamp-3">{note.content}</p>
      {note.tags?.length ? <div className="mt-2 text-xs text-gray-500">#{note.tags.join(" #")}</div> : null}
      <div className="mt-3 flex gap-2">
        <Link to={`/notes/${note._id}`} className="px-3 py-1 rounded border">Edit</Link>
      </div>
    </div>
  );
}
