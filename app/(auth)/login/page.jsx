import Link from "next/link";
import { loginAction } from "../actions";
import { img } from "next/image";

export default function LoginPage({ searchParams }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-500 via-slate-50 to-white px-4 py-10">
      <section className="card-soft w-full max-w-md p-8">
        <div className="mb-8">
          <p className="flex items-center gap-0 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-600">
            <img src="/logo.png" alt="Logo" className="h-20 w-20 object-contain" />
            Finance Manager
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-800">Masuk akun</h1>
          <p className="mt-2 text-sm text-slate-500">
            Kelola pemasukan, pengeluaran, dan saldo harian anda dalam satu dashboard.
          </p>
        </div>

        {searchParams?.error ? (
          <div className="mb-5 rounded-xl border border-red-200/60 bg-red-50/80 px-4 py-3 text-sm font-medium text-red-700">
            {searchParams.error}
          </div>
        ) : null}

        <form action={loginAction} className="space-y-5">
          <label className="block">
            <span className="text-sm font-medium text-slate-600">Email</span>
            <input
              className="input-field mt-2 w-full px-4 py-3"
              name="email"
              type="email"
              placeholder="nama@email.com"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-600">Password</span>
            <input
              className="input-field mt-2 w-full px-4 py-3"
              name="password"
              type="password"
              placeholder="Masukkan password"
              required
            />
          </label>

          <button className="btn-primary w-full px-4 py-3 font-semibold text-white">
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Belum punya akun?{" "}
          <Link className="font-semibold text-emerald-600 hover:text-emerald-700" href="/register">
            Register
          </Link>
        </p>
      </section>
    </main>
  );
}