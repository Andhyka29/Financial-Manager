export default function TransactionForm({ title, tone, action }) {
  const isIncome = tone === "income";
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form action={action} className="card-blur p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">{title}</h2>
          <p className="text-sm text-slate-500">
            {isIncome ? "Catat uang masuk." : "Catat uang keluar."}
          </p>
        </div>
        <span
          className={`rounded-xl px-3 py-1 text-sm font-semibold ${
            isIncome ? "bg-emerald-50/70 text-emerald-700" : "bg-rose-50/70 text-rose-700"
          }`}
        >
          {isIncome ? "Input" : "Output"}
        </span>
      </div>

      <div className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-600">Nominal</span>
          <input
            className="input-field mt-2 w-full px-4 py-3"
            name="amount"
            type="number"
            min="1"
            step="0.01"
            placeholder="Contoh: 150000"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-600">Tanggal</span>
          <input
            className="input-field mt-2 w-full px-4 py-3"
            name="date"
            type="date"
            defaultValue={today}
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-600">Keterangan</span>
          <textarea
            className="input-field mt-2 min-h-24 w-full resize-y px-4 py-3"
            name="description"
            placeholder={isIncome ? "Gaji, bonus, pembayaran klien" : "Belanja, transport, tagihan"}
            required
          />
        </label>

        <button
          className={`w-full px-4 py-3 font-semibold text-white transition ${
            isIncome ? "btn-primary" : "btn-danger"
          }`}
        >
          Simpan {isIncome ? "Pemasukan" : "Pengeluaran"}
        </button>
      </div>
    </form>
  );
}