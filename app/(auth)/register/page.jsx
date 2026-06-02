import Link from "next/link";
import { registerAction } from "../actions";
import { img } from "next/image";

export default function RegisterPage({ searchParams }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-500 via-slate-50 to-white px-4 py-10">
      <section className="card-soft w-full max-w-md p-5">
        <div className="mb-3">
          <p className="flex items-center m-1 gap-0 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-600">
            <img src="/logo.png" alt="Logo" className="h-16 w-16 object-contain" />
            Finance Manager
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-800">Buat akun</h1>
          <p className="mt-2 text-sm text-slate-500">
            Mulai catat arus keuangan dan pantau saldo anda dengan mudah.
          </p>
        </div>

        {searchParams?.error ? (
          <div className="mb-5 rounded-xl border border-red-200/60 bg-red-50/80 px-4 py-3 text-sm font-medium text-red-700">
            {searchParams.error}
          </div>
        ) : null}

        <form action={registerAction} className="space-y-5">
          <label className="block">
            <span className="text-sm font-medium text-slate-600">Nama</span>
            <input
              className="input-field mt-2 w-full px-4 py-3"
              name="name"
              placeholder="Nama lengkap"
              required
            />
          </label>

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
              placeholder="Minimal 6 karakter"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-600">Confirm Password</span>
            <input
              className="input-field mt-2 w-full px-4 py-3"
              name="confirmPassword"
              type="password"
              placeholder="Ulangi password"
              required
            />
          </label>

          <button className="btn-primary w-full px-4 py-3 font-semibold text-white">
            Register
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Sudah punya akun?{" "}
          <Link className="font-semibold text-emerald-600 hover:text-emerald-700" href="/login">
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}