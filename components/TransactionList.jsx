export default function TransactionList({ transactions, currencyFormatter }) {
  return (
    <section className="card-blur p-6">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-800">Riwayat Transaksi</h2>
        <p className="text-sm text-slate-500">Pemasukan dan pengeluaran terbaru beserta keterangannya.</p>
      </div>

      <div className="space-y-3">
        {transactions.length ? (
          transactions.map((transaction) => {
            const isIncome = transaction.type === "INCOME";
            return (
              <article
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200/50 bg-white/70 p-4 backdrop-blur-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center"
                key={transaction.id}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                        isIncome ? "bg-emerald-50/80 text-emerald-700" : "bg-rose-50/80 text-rose-700"
                      }`}
                    >
                      {isIncome ? "Pemasukan" : "Pengeluaran"}
                    </span>
                    <time className="text-sm text-slate-500">{transaction.dateLabel}</time>
                  </div>
                  <p className="mt-2 font-semibold text-slate-800">{transaction.description}</p>
                </div>
                <p className={`text-lg font-bold ${isIncome ? "text-emerald-700" : "text-rose-700"}`}>
                  {isIncome ? "+" : "-"}
                  {currencyFormatter.format(transaction.amount)}
                </p>
              </article>
            );
          })
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300/50 bg-white/50 p-8 text-center text-sm text-slate-500">
            Belum ada transaksi. Tambahkan pemasukan atau pengeluaran pertama.
          </div>
        )}
      </div>
    </section>
  );
}