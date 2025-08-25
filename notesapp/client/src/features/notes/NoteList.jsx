import { useEffect, useState, useMemo } from "react";
import axiosClient from "../../api/axiosClient";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";
import NoteCard from "./components/NoteCard";
import { Link } from "react-router-dom";

export default function NotesList() {
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(8);
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("");
  const [sort, setSort] = useState("-updatedAt");
  const [totalPages, setTotalPages] = useState(1);

  const params = useMemo(()=>({ page, limit, q, tag, sort }), [page, limit, q, tag, sort]);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const { data } = await axiosClient.get("/api/notes", { params });
      setNotes(data.items);
      setTotalPages(data.totalPages);
    } finally { setLoading(false); }
  };

  useEffect(()=>{ fetchNotes(); }, [page, q, tag, sort]);

  const deleteNote = async (id) => {
    const prev = notes;
    setNotes(prev.filter(n=>n._id !== id)); // optimistic
    try { await axiosClient.delete(`/api/notes/${id}`); }
    catch { setNotes(prev); }
  };

  const togglePin = async (note) => {
    const prev = notes;
    setNotes(prev.map(n => n._id===note._id ? { ...n, pinned: !n.pinned } : n));
    try { await axiosClient.patch(`/api/notes/${note._id}`, { pinned: !note.pinned }); }
    catch { setNotes(prev); }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <SearchBar q={q} setQ={setQ} sort={sort} setSort={setSort} tag={tag} setTag={setTag} />
        <Link to="/notes/new" className="px-3 py-2 rounded bg-black text-white">+ New</Link>
      </div>

      {loading ? <p>Loading...</p> : notes.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border text-center text-gray-600">
          No notes found. Create your first note!
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {notes.map(n => <NoteCard key={n._id} note={n} onDelete={deleteNote} onTogglePin={togglePin} />)}
        </div>
      )}
      <div className="flex justify-end"><Pagination page={page} setPage={setPage} totalPages={totalPages} /></div>
    </div>
  );
}
