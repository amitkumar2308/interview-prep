import { useForm } from "react-hook-form";
import { useAuthStore } from "../../app/store";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { register, handleSubmit } = useForm();
  const signup = useAuthStore((s) => s.register);
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      await signup(values);
      navigate("/");
    } catch (e) {
      alert(e?.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="mx-auto max-w-sm mt-14 bg-white p-6 rounded-xl shadow">
      <h1 className="text-xl font-semibold mb-4">Create your account</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Name" {...register("name", { required: true })}/>
        <input className="w-full border p-2 rounded" placeholder="Email" {...register("email", { required: true })}/>
        <input className="w-full border p-2 rounded" placeholder="Password" type="password" {...register("password", { required: true, minLength: 6 })}/>
        <button className="w-full bg-black text-white py-2 rounded">Sign up</button>
      </form>
      <p className="text-sm mt-3">Have an account? <Link className="underline" to="/login">Login</Link></p>
    </div>
  );
}
