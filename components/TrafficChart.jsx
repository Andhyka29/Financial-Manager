function pointsFromData(data) {
  if (!data.length) return "";
  const width = 720;
  const height = 220;
  const padding = 18;
  const max = Math.max(...data.map((item) => Math.abs(item.net)), 1);

  return data
    .map((item, index) => {
      const x = padding + (index * (width - padding * 2)) / Math.max(data.length - 1, 1);
      const y = height / 2 - (item.net / max) * (height / 2 - padding);
      return `${x},${y}`;
    })
    .join(" ");
}

export default function TrafficChart({ data, currencyFormatter }) {
  const points = pointsFromData(data);
  const latest = data[data.length - 1];

  return (
    <section className="card-blur p-6">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Traffic Keuangan</h2>
          <p className="text-sm text-slate-500">
            Naik saat pemasukan lebih besar, turun saat pengeluaran lebih besar.
          </p>
        </div>
        <div className="btn-secondary px-4 py-2.5 text-sm font-semibold text-slate-700">
          {latest ? currencyFormatter.format(latest.net) : "Belum ada data"}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200/50 bg-slate-50/50">
        {data.length ? (
          <svg className="h-64 w-full" viewBox="0 0 720 220" role="img" aria-label="Grafik traffic keuangan">
            <line x1="0" x2="720" y1="110" y2="110" stroke="#cbd5e1" strokeDasharray="6 6" />
            <polyline points={points} fill="none" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
            {data.map((item, index) => {
              const [x, y] = points.split(" ")[index].split(",");
              const positive = item.net >= 0;
              return (
                <g key={item.date}>
                  <circle cx={x} cy={y} r="6" fill={positive ? "#059669" : "#e11d48"} />
                </g>
              );
            })}
          </svg>
        ) : (
          <div className="flex h-64 items-center justify-center px-4 text-center text-sm text-slate-500">
            Belum ada pemasukan atau pengeluaran untuk ditampilkan.
          </div>
        )}
      </div>

      {data.length ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {data.slice(-4).map((item) => (
            <div key={item.date} className="btn-secondary p-3">
              <p className="text-sm font-semibold text-slate-700">{item.label}</p>
              <p className={item.net >= 0 ? "text-sm text-emerald-700" : "text-sm text-rose-700"}>
                {currencyFormatter.format(item.net)}
              </p>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}