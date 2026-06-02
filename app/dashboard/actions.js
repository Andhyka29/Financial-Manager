"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { clearSession, getCurrentUser } from "@/lib/session";

function readTransaction(formData, type) {
  const amount = Number(formData.get("amount"));
  const date = String(formData.get("date") || "");
  const description = String(formData.get("description") || "").trim();

  if (!Number.isFinite(amount) || amount <= 0 || !date || !description) {
    throw new Error("Data transaksi tidak valid");
  }

  return {
    type,
    amount,
    date: new Date(`${date}T00:00:00.000Z`),
    description
  };
}

export async function createIncomeAction(formData) {
  const user = getCurrentUser();
  if (!user) redirect("/login");

  await prisma.transaction.create({
    data: {
      ...readTransaction(formData, "INCOME"),
      userId: user.id
    }
  });

  revalidatePath("/dashboard");
}

export async function createExpenseAction(formData) {
  const user = getCurrentUser();
  if (!user) redirect("/login");

  await prisma.transaction.create({
    data: {
      ...readTransaction(formData, "EXPENSE"),
      userId: user.id
    }
  });

  revalidatePath("/dashboard");
}

export async function logoutAction() {
  clearSession();
  redirect("/login");
}
