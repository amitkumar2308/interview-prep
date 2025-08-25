export default function SearchBar({ q, setQ, sort, setSort, tag, setTag }) {
  return (
    <div className="flex flex-wrap gap-2">
      <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search title/content..." className="border p-2 rounded flex-1"/>
      <input value={tag} onChange={(e)=>setTag(e.target.value)} placeholder="Tag" className="border p-2 rounded w-36"/>
      <select value={sort} onChange={(e)=>setSort(e.target.value)} className="border p-2 rounded w-40">
        <option value="-updatedAt">Newest</option>
        <option value="updatedAt">Oldest</option>
        <option value="title">Title A→Z</option>
        <option value="-title">Title Z→A</option>
      </select>
    </div>
  );
}
