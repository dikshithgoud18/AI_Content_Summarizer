const HistoryList = ({ summaries, selectedId, onSelect, onDelete }) => {
  if (!summaries?.length) {
    return <p className="mt-6 text-slate-400">No summaries found yet.</p>;
  }

  return (
    <div className="mt-6 space-y-4">
      {summaries.map((summary) => (
        <article
          key={summary._id}
          onClick={() => onSelect(summary)}
          className={`cursor-pointer rounded-3xl border p-5 transition ${
            selectedId === summary._id
              ? 'border-cyan-400 bg-cyan-500/10'
              : 'border-slate-800 bg-slate-950/80 hover:border-slate-600'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">{summary.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{summary.sourceType.toUpperCase()} • {new Date(summary.createdAt).toLocaleDateString()}</p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(summary._id);
              }}
              className="rounded-2xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300 transition hover:bg-red-500/20"
            >
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
};

export default HistoryList;
