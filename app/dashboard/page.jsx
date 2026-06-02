import { redirect } from "next/navigation";
import SummaryCard from "@/components/SummaryCard";
import TrafficChart from "@/components/TrafficChart";
import TransactionForm from "@/components/TransactionForm";
import TransactionList from "@/components/TransactionList";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { createExpenseAction, createIncomeAction, logoutAction } from "./actions";

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric"
});

function buildTraffic(transactions) {
  const grouped = new Map();

  for (const transaction of transactions) {
    const key = transaction.date.toISOString().slice(0, 10);
    const current = grouped.get(key) || { income: 0, expense: 0 };
    if (transaction.type === "INCOME") {
      current.income += Number(transaction.amount);
    } else {
      current.expense += Number(transaction.amount);
    }
    grouped.set(key, current);
  }

  return Array.from(grouped.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, value]) => ({
      date,
      label: dateFormatter.format(new Date(`${date}T00:00:00.000Z`)),
      net: value.income - value.expense
    }));
}

export default async function DashboardPage() {
  const user = getCurrentUser();
  if (!user) redirect("/login");

  const transactions = await prisma.transaction.findMany({
    where: { userId: user.id },
    orderBy: [{ date: "desc" }, { createdAt: "desc" }]
  });

  const normalizedTransactions = transactions.map((transaction) => ({
    id: transaction.id,
    type: transaction.type,
    amount: Number(transaction.amount),
    description: transaction.description,
    date: transaction.date,
    dateLabel: dateFormatter.format(transaction.date)
  }));

  const totalIncome = normalizedTransactions
    .filter((transaction) => transaction.type === "INCOME")
    .reduce((total, transaction) => total + transaction.amount, 0);
  const totalExpense = normalizedTransactions
    .filter((transaction) => transaction.type === "EXPENSE")
    .reduce((total, transaction) => total + transaction.amount, 0);
  const balance = totalIncome - totalExpense;
  const trafficData = buildTraffic(transactions);

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-green-500">
      <header className="card-blur mx-4 mt-4 mb-6">
        <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center text-sm font-semibold uppercase tracking-[0.16em] text-emerald-600">
              <img src="/logo.png" alt="Logo" className="h-16 w-16 object-contain" />
              Finance Manager
            </p>
            <h1 className=" text-2xl font-bold text-slate-800">Dashboard {user.name}</h1>
          </div>
          <form action={logoutAction}>
            <button className="btn-secondary px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-red-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600">
              Logout
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-4 lg:px-8">
        <section className="grid gap-5 md:grid-cols-3">
          <SummaryCard label="Jumlah Saldo" value={currencyFormatter.format(balance)} tone="balance" />
          <SummaryCard label="Total Pemasukan" value={currencyFormatter.format(totalIncome)} tone="income" />
          <SummaryCard label="Total Pengeluaran" value={currencyFormatter.format(totalExpense)} tone="expense" />
        </section>

        <TrafficChart data={trafficData} currencyFormatter={currencyFormatter} />

        <section className="grid gap-6 lg:grid-cols-2">
          <TransactionForm title="Input Pemasukan" tone="income" action={createIncomeAction} />
          <TransactionForm title="Output Pengeluaran" tone="expense" action={createExpenseAction} />
        </section>

        <TransactionList
          transactions={normalizedTransactions.slice(0, 12)}
          currencyFormatter={currencyFormatter}
        />
      </div>
    </main>
  );
}
