import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useState } from "react";
import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";
// import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function SetPassword() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { setPassword } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    const form = new FormData(e.currentTarget);
    const result = await setPassword({
      token: params.get("token"),
      password: form.get("password"),
      confirmPassword: form.get("confirmPassword"),
    });
    if (!result.ok) return setError(result.message);
    setMessage(result.message);
    setDone(true);
  };

  return (
    <main className="min-h-[70vh] bg-[#f7f8fa] px-4 py-12 sm:py-16">
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="bg-[#243346] px-6 py-8 text-white">
          <div className="mb-4 inline-flex rounded-xl bg-white p-2">
            <LockKeyhole className="text-[#D9A537]" size={23} />
          </div>
          <p className="text-sm font-bold uppercase tracking-[.18em] text-[#D9A537]">Brass Leaf Uniforms</p>
          <h1 className="mt-2 text-3xl font-black">Set Password</h1>
          <p className="mt-2 text-sm text-slate-300">Create your password to continue to your account.</p>
        </div>

        <form onSubmit={submit} className="p-6 sm:p-8">
          <label className="mb-1.5 block text-sm font-bold text-[#243346]">Password</label>
          <div className="relative">
            <input name="password" required type={showPassword ? "text" : "password"} className="input-field h-11 w-full !px-4 !pr-12" placeholder="Enter password" />
            <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <label className="mb-1.5 mt-5 block text-sm font-bold text-[#243346]">Confirm Password</label>
          <div className="relative">
            <input name="confirmPassword" required type={showConfirm ? "text" : "password"} className="input-field h-11 w-full !px-4 !pr-12" placeholder="Confirm password" />
            <button type="button" onClick={() => setShowConfirm((v) => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && <p className="mt-4 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700">{error}</p>}
          {message && <p className="mt-4 rounded-xl bg-green-50 px-3 py-2.5 text-sm text-green-700">{message}</p>}

          {!done ? (
            <button type="submit" className="btn-gold mt-5 w-full justify-center">Set Password</button>
          ) : (
            <button
                type="button"
                onClick={() =>
                  navigate("/", {
                    state: {
                      openLogin: true,
                    },
                  })
                }
                className="btn-gold mt-5 flex w-full justify-center"
              >
                Open Login
              </button>
            // <Link to="/" className="btn-gold mt-5 flex w-full justify-center">Open Login</Link>
          )}
        </form>
      </div>
    </main>
  );
}
