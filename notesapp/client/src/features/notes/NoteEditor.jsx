import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

export default function NoteEditor() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  useEffect(() => {
    if (isEdit) {
      axiosClient.get(`/api/notes/${id}`).then(({data})=>{
        reset({ title: data.title, content: data.content, tags: data.tags?.join(",") || "", pinned: data.pinned });
      });
    }
  }, [id]);

  const onSubmit = async (values) => {
    const payload = {
      title: values.title,
      content: values.content,
      tags: values.tags ? values.tags.split(",").map(t=>t.trim()).filter(Boolean) : [],
      pinned: values.pinned || false,
    };

    const file = values.attachment?.[0];
    let formData;
    if (file) {
      formData = new FormData();
      Object.entries(payload).forEach(([k,v]) => formData.append(k, Array.isArray(v) ? JSON.stringify(v) : v));
      formData.append("attachment", file);
    }

    if (isEdit) {
      await axiosClient[formData ? "put" : "patch"](`/api/notes/${id}`, formData || payload, {
        headers: formData ? { "Content-Type": "multipart/form-data" } : {}
      });
    } else {
      await axiosClient.post("/api/notes", formData || payload, {
        headers: formData ? { "Content-Type": "multipart/form-data" } : {}
      });
    }
    navigate("/");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow border max-w-2xl">
      <h2 className="text-xl font-semibold mb-4">{isEdit ? "Edit Note" : "New Note"}</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Title" {...register("title", { required: true })}/>
        <textarea className="w-full border p-2 rounded h-40" placeholder="Write your note..." {...register("content", { required: true })}/>
        <input className="w-full border p-2 rounded" placeholder="Tags (comma separated)" {...register("tags")} />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" {...register("pinned")} />Pinned</label>
        <input type="file" accept="image/*,application/pdf" {...register("attachment")} />
        <button className="px-4 py-2 bg-black text-white rounded">{isEdit ? "Save" : "Create"}</button>
      </form>
    </div>
  );
}
