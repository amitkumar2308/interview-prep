import axiosClient from "../../../api/axiosClient";
import { useAuthStore } from "../../../app/store";
import { useRef, useState } from "react";

export default function AvatarUpload() {
  const inputRef = useRef();
  const { user, fetchMe } = useAuthStore();
  const [loading, setLoading] = useState(false);

  const onPick = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("avatar", file);
    setLoading(true);
    try {
      await axiosClient.post("/api/auth/profile/avatar", fd, { headers: { "Content-Type":"multipart/form-data" }});
      await fetchMe();
    } finally { setLoading(false); }
  };

  return (
    <div className="flex items-center gap-4">
      <img src={user?.avatarUrl} className="w-20 h-20 rounded-full object-cover border" />
      <div className="space-x-2">
        <button onClick={()=>inputRef.current.click()} className="px-3 py-1 rounded border">{loading? "Uploading..." : "Change Avatar"}</button>
        <input ref={inputRef} type="file" className="hidden" accept="image/*" onChange={onPick}/>
      </div>
    </div>
  );
}
