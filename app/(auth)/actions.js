"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { hashPassword, verifyPassword } from "@/lib/password";
import { setSession } from "@/lib/session";

function getValue(formData, key) {
  return String(formData.get(key) || "").trim();
}

export async function registerAction(formData) {
  const name = getValue(formData, "name");
  const email = getValue(formData, "email").toLowerCase();
  const password = String(formData.get("password") || "");
  const confirmPassword = String(formData.get("confirmPassword") || "");

  if (!name || !email || !password || !confirmPassword) {
    redirect("/register?error=Lengkapi semua field");
  }

  if (password.length < 6) {
    redirect("/register?error=Password minimal 6 karakter");
  }

  if (password !== confirmPassword) {
    redirect("/register?error=Konfirmasi password tidak sama");
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    redirect("/register?error=Email sudah terdaftar");
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: hashPassword(password)
    }
  });

  setSession(user);
  redirect("/dashboard");
}

export async function loginAction(formData) {
  const email = getValue(formData, "email").toLowerCase();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    redirect("/login?error=Email dan password wajib diisi");
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !verifyPassword(password, user.passwordHash)) {
    redirect("/login?error=Email atau password salah");
  }

  setSession(user);
  redirect("/dashboard");
}
