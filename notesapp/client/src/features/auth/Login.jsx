import { useForm } from "react-hook-form";
import { useAuthStore } from "../../app/store";
import { useLocation, useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const { state } = useLocation();

  const onSubmit = async (values) => {
    try {
      await login(values.email, values.password);
      navigate(state?.from?.pathname || "/");
    } catch (e) {
      alert(e?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="mx-auto max-w-sm mt-14 bg-white p-6 rounded-xl shadow">
      <h1 className="text-xl font-semibold mb-4">Welcome back</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Email" {...register("email", { required: true })}/>
        <input className="w-full border p-2 rounded" placeholder="Password" type="password" {...register("password", { required: true })}/>
        <button className="w-full bg-black text-white py-2 rounded">Login</button>
      </form>
      <p className="text-sm mt-3">New here? <Link className="underline" to="/register">Create account</Link></p>
    </div>
  );
}
