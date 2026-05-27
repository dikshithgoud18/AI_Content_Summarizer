const AnalyticsPanel = ({ analytics }) => {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-soft">
      <h2 className="text-xl font-semibold text-white">Analytics</h2>
      <p className="mt-2 text-slate-400">Usage and summary trends from your account.</p>

      <div className="mt-6 grid gap-4">
        <div className="rounded-3xl bg-slate-900 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Total summaries</p>
          <p className="mt-2 text-3xl font-semibold text-white">{analytics.total}</p>
        </div>

        <div className="rounded-3xl bg-slate-900 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Source type breakdown</p>
          <div className="mt-3 space-y-2">
            {analytics.breakdown?.map((item) => (
              <div key={item._id} className="flex items-center justify-between text-slate-200">
                <span>{item._id}</span>
                <span className="text-cyan-300">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-slate-900 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Recent summaries</p>
          <ul className="mt-3 space-y-2 text-slate-200">
            {analytics.recent?.map((item) => (
              <li key={item._id} className="rounded-2xl bg-slate-950/80 px-4 py-3 text-sm">
                {item.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPanel;
