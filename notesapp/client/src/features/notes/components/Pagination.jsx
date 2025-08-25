export default function Pagination({ page, setPage, totalPages }) {
  return (
    <div className="flex items-center gap-2">
      <button disabled={page<=1} onClick={()=>setPage(page-1)} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
      <span className="text-sm">Page {page} / {totalPages || 1}</span>
      <button disabled={page>=totalPages} onClick={()=>setPage(page+1)} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
    </div>
  );
}
