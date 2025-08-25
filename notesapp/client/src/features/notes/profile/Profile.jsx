import { useForm } from "react-hook-form";
import { useAuthStore } from "../../../app/store";
import axiosClient from "../../../api/axiosClient";
import AvatarUpload from "./AvatarUpload";

export default function Profile() {
  const { user, fetchMe } = useAuthStore();
  const { register, handleSubmit, reset } = useForm({ values: { name: user?.name || "" } });

  const onSubmit = async (values) => {
    await axiosClient.patch("/api/auth/profile", values);
    await fetchMe();
    alert("Profile updated");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Your Profile</h1>
      <AvatarUpload />
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-4 rounded-xl shadow border max-w-md space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Name" {...register("name", { required: true })}/>
        <button className="px-4 py-2 bg-black text-white rounded">Save</button>
      </form>
    </div>
  );
}
