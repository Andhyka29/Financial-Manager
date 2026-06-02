export default function SummaryCard({ label, value, tone }) {
  const styles = {
    balance: "border-emerald-200 bg-emerald-50/70 text-emerald-700",
    income: "border-sky-200 bg-sky-50/70 text-sky-700",
    expense: "border-rose-200 bg-rose-50/70 text-rose-700"
  };

  return (
    <div className="card-blur p-6">
      <div className={`mb-5 inline-flex rounded-xl border px-4 py-1.5 text-sm font-semibold ${styles[tone]}`}>
        {label}
      </div>
      <p className="break-words text-3xl font-bold text-slate-800">{value}</p>
    </div>
  );
}