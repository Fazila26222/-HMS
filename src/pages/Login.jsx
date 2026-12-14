import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail, Lock, Eye, EyeOff, LogIn, UserPlus, User, Phone,
  ShieldCheck, Stethoscope, Pill, Headset, FlaskConical,
  FileText, ClipboardList,
} from "lucide-react";
// Adjust this path to wherever your Supabase client lives
import { supabase } from "../client";

const ROLES = [
  { id: "admin", label: "Admin", Icon: ShieldCheck, chip: "bg-blue-100 text-blue-700", ring: "ring-blue-500" },
  { id: "doctor", label: "Doctor", Icon: Stethoscope, chip: "bg-emerald-100 text-emerald-700", ring: "ring-emerald-500" },
  { id: "pharmacist", label: "Pharmacist", Icon: Pill, chip: "bg-violet-100 text-violet-700", ring: "ring-violet-500" },
  { id: "receptionist", label: "Receptionist", Icon: Headset, chip: "bg-orange-100 text-orange-700", ring: "ring-orange-500" },
  { id: "lab", label: "Lab", Icon: FlaskConical, chip: "bg-sky-100 text-sky-700", ring: "ring-sky-500" },
  { id: "patient", label: "Patient", Icon: User, chip: "bg-pink-100 text-pink-700", ring: "ring-pink-500" },
];

// Where each role lands after login — change these to your real routes
const ROLE_ROUTES = {
  admin: "/",
  doctor: "/",
  pharmacist: "/",
  receptionist: "/",
  lab: "/",
  patient: "/",
};

const FEATURES = [
  { Icon: Stethoscope, text: "Manage Patients & Appointments" },
  { Icon: FileText, text: "Access Medical Records" },
  { Icon: ShieldCheck, text: "Fast & Secure Healthcare Services" },
];

function Logo() {
  return (
    <svg viewBox="0 0 64 56" className="h-14 w-14" fill="none" stroke="#1d4ed8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M32 52C12 36 4 28 4 18 4 10 10 4 18 4c6 0 11 3 14 8 3-5 8-8 14-8 8 0 14 6 14 14 0 10-8 18-28 34z" />
      <path d="M10 28h12l5-10 8 18 5-8h8" strokeWidth="3" />
    </svg>
  );
}

function Field({ icon: Icon, right, ...props }) {
  return (
    <div className="flex h-14 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
      <Icon className="h-5 w-5 shrink-0 text-slate-500" />
      <input
        {...props}
        className="h-full w-full bg-transparent text-slate-800 outline-none placeholder:text-slate-500"
      />
      {right}
    </div>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("login");
  const [role, setRole] = useState(null); // optional: restrict login to a role
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null); // { type: "error" | "success", text }

  const [form, setForm] = useState({
    fullName: "", phone: "", email: "", password: "", confirm: "",
  });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // Restore remembered email
  useEffect(() => {
    try {
      const saved = localStorage.getItem("hms_remember_email");
      if (saved) {
        setForm((f) => ({ ...f, email: saved }));
        setRemember(true);
      }
    } catch { /* storage unavailable */ }
  }, []);

  // Already signed in? Skip the form.
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate("/", { replace: true });
    });
  }, [navigate]);

  const switchTab = (t) => {
    setTab(t);
    setMessage(null);
  };

  async function handleLogin(e) {
    e.preventDefault();
    setMessage(null);
    if (!form.email || !form.password) {
      return setMessage({ type: "error", text: "Enter your email and password." });
    }
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: form.email.trim(),
      password: form.password,
    });
    if (error) {
      setLoading(false);
      return setMessage({ type: "error", text: error.message });
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role, full_name")
      .eq("id", data.user.id)
      .single();

    if (profileError || !profile) {
      await supabase.auth.signOut();
      setLoading(false);
      return setMessage({ type: "error", text: "No profile found for this account. Contact the administrator." });
    }

    // If a role chip is selected, the account must have that role
    if (role && profile.role !== role) {
      await supabase.auth.signOut();
      setLoading(false);
      return setMessage({ type: "error", text: `This account is not registered as ${role}.` });
    }

    try {
      if (remember) localStorage.setItem("hms_remember_email", form.email.trim());
      else localStorage.removeItem("hms_remember_email");
    } catch { /* ignore */ }

    setLoading(false);
    navigate(ROLE_ROUTES[profile.role] || "/", { replace: true });
  }

  async function handleRegister(e) {
    e.preventDefault();
    setMessage(null);
    if (!form.fullName || !form.email || !form.password) {
      return setMessage({ type: "error", text: "Fill in your name, email and password." });
    }
    if (form.password.length < 6) {
      return setMessage({ type: "error", text: "Password must be at least 6 characters." });
    }
    if (form.password !== form.confirm) {
      return setMessage({ type: "error", text: "Passwords do not match." });
    }
    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
      options: {
        // The database trigger copies these into the profiles table.
        // Role is always set to "patient" server-side.
        data: { full_name: form.fullName.trim(), phone: form.phone.trim() },
      },
    });
    setLoading(false);

    if (error) return setMessage({ type: "error", text: error.message });

    if (data.session) {
      navigate(ROLE_ROUTES.patient, { replace: true });
    } else {
      setMessage({ type: "success", text: "Account created. Check your email to confirm it, then log in." });
      setTab("login");
    }
  }

  async function handleForgot() {
    setMessage(null);
    if (!form.email) {
      return setMessage({ type: "error", text: "Enter your email above, then select Forgot Password." });
    }
    const { error } = await supabase.auth.resetPasswordForEmail(form.email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setMessage(
      error
        ? { type: "error", text: error.message }
        : { type: "success", text: "Password reset link sent. Check your email." }
    );
  }

  const eyeBtn = (
    <button
      type="button"
      onClick={() => setShowPw((s) => !s)}
      className="text-slate-500 hover:text-slate-700"
      aria-label={showPw ? "Hide password" : "Show password"}
    >
      {showPw ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
    </button>
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-50">
      {/* corner swooshes */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/30 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-blue-600/30 blur-2xl" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-2 lg:px-12">
        {/* LEFT — branding */}
        <section className="hidden lg:block">
          <div className="flex items-center gap-4">
            <Logo />
            <div className="h-14 w-px bg-blue-900" />
            <div className="text-3xl font-semibold leading-tight text-blue-950">
              Hospital
              <div className="text-2xl font-normal">Management System</div>
            </div>
          </div>
          <p className="mt-5 w-fit border-b-2 border-blue-500 pb-2 text-lg text-slate-600">
            Better Care. Healthier Tomorrow.
          </p>

          <h1 className="mt-10 text-6xl font-extrabold leading-[1.05] text-blue-950">
            Your Health
            <span className="block text-blue-600">Our Priority</span>
          </h1>
          <p className="mt-6 max-w-sm text-xl text-slate-800">
            Advanced care, modern technology, and a healthier community.
          </p>

          <ul className="mt-8 space-y-4">
            {FEATURES.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-4 text-lg text-slate-800">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white">
                  <Icon className="h-5 w-5" />
                </span>
                {text}
              </li>
            ))}
          </ul>

          {/* Put a hospital photo at public/hospital-building.png (optional) */}
          <img
            src="/hospital-building.png"
            alt=""
            className="mt-8 max-h-64 object-contain"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        </section>

        {/* RIGHT — auth card */}
        <section className="mx-auto w-full max-w-xl rounded-3xl bg-white p-8 shadow-2xl shadow-blue-900/10 ring-1 ring-slate-100">
          {/* Tabs */}
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5" role="tablist">
            {[
              { id: "login", label: "Login", Icon: LogIn },
              { id: "register", label: "Register", Icon: UserPlus },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                onClick={() => switchTab(id)}
                className={`flex h-12 items-center justify-center gap-2 rounded-xl text-lg font-medium transition ${
                  tab === id
                    ? "bg-gradient-to-r from-blue-700 to-blue-600 text-white shadow-md"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                <Icon className="h-5 w-5" />
                {label}
              </button>
            ))}
          </div>

          <div className="mt-8 text-center">
            <h2 className="text-4xl font-extrabold text-blue-950">
              {tab === "login" ? "Welcome Back!" : "Create Account"}
            </h2>
            <p className="mt-2 text-lg text-slate-600">
              {tab === "login" ? "Please login to your account" : "Register as a patient to get started"}
            </p>
          </div>

          {message && (
            <div
              role="alert"
              className={`mt-5 rounded-xl px-4 py-3 text-sm ${
                message.type === "error" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"
              }`}
            >
              {message.text}
            </div>
          )}

          {tab === "login" ? (
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <Field icon={Mail} type="email" placeholder="Email Address" value={form.email} onChange={set("email")} autoComplete="email" />
              <Field
                icon={Lock}
                type={showPw ? "text" : "password"}
                placeholder="Password"
                value={form.password}
                onChange={set("password")}
                autoComplete="current-password"
                right={eyeBtn}
              />

              <div className="flex items-center justify-between text-base">
                <label className="flex cursor-pointer items-center gap-2 text-slate-800">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  Remember me
                </label>
                <button type="button" onClick={handleForgot} className="font-medium text-blue-600 hover:underline">
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-800 text-xl font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:brightness-110 disabled:opacity-60"
              >
                <LogIn className="h-5 w-5" />
                {loading ? "Logging in…" : "Login"}
              </button>

              <div className="flex items-center gap-4 text-slate-700">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="font-medium">OR</span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              <p className="text-center text-sm text-slate-500">Select your role to sign in as</p>
              <div className="grid grid-cols-3 gap-3">
                {ROLES.map(({ id, label, Icon, chip, ring }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setRole(role === id ? null : id)}
                    aria-pressed={role === id}
                    className={`flex h-14 items-center justify-center gap-2 rounded-xl px-2 text-base font-medium transition ${chip} ${
                      role === id ? `ring-2 ${ring}` : "hover:brightness-95"
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    {label}
                  </button>
                ))}
              </div>

              <p className="pt-2 text-center text-slate-700">
                Don&apos;t have an account?{" "}
                <button type="button" onClick={() => switchTab("register")} className="font-medium text-blue-600 hover:underline">
                  Register here
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="mt-6 space-y-4">
              <Field icon={User} type="text" placeholder="Full Name" value={form.fullName} onChange={set("fullName")} autoComplete="name" />
              <Field icon={Phone} type="tel" placeholder="Phone Number" value={form.phone} onChange={set("phone")} autoComplete="tel" />
              <Field icon={Mail} type="email" placeholder="Email Address" value={form.email} onChange={set("email")} autoComplete="email" />
              <Field
                icon={Lock}
                type={showPw ? "text" : "password"}
                placeholder="Password"
                value={form.password}
                onChange={set("password")}
                autoComplete="new-password"
                right={eyeBtn}
              />
              <Field
                icon={Lock}
                type={showPw ? "text" : "password"}
                placeholder="Confirm Password"
                value={form.confirm}
                onChange={set("confirm")}
                autoComplete="new-password"
              />

              <button
                type="submit"
                disabled={loading}
                className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-800 text-xl font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:brightness-110 disabled:opacity-60"
              >
                <UserPlus className="h-5 w-5" />
                {loading ? "Creating account…" : "Register"}
              </button>

              <p className="pt-2 text-center text-slate-700">
                Already have an account?{" "}
                <button type="button" onClick={() => switchTab("login")} className="font-medium text-blue-600 hover:underline">
                  Login here
                </button>
              </p>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}