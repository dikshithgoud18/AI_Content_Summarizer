import { useState } from 'react';

const SummaryCard = ({ summary, onUpdate }) => {
  const [editMode, setEditMode] = useState(false);
  const [title, setTitle] = useState(summary.title);

  const save = async () => {
    await onUpdate(summary._id, title);
    setEditMode(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          {editMode ? (
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100"
            />
          ) : (
            <h2 className="text-2xl font-semibold text-white">{summary.title}</h2>
          )}
          <p className="mt-2 text-sm text-slate-400">Created {new Date(summary.createdAt).toLocaleString()}</p>
        </div>
        <div className="flex gap-3">
          {editMode ? (
            <button onClick={save} className="rounded-3xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950">
              Save
            </button>
          ) : (
            <button onClick={() => setEditMode(true)} className="rounded-3xl border border-slate-700 px-4 py-3 text-sm text-slate-200">
              Edit title
            </button>
          )}
        </div>
      </div>

      <div className="space-y-5 rounded-3xl border border-slate-800 bg-slate-950/80 p-5">
        <section>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Source</p>
          <p className="mt-3 text-slate-200 whitespace-pre-wrap">{summary.sourceText.slice(0, 600)}{summary.sourceText.length > 600 ? '...' : ''}</p>
        </section>
        <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-slate-900 p-5">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Short summary</p>
            <p className="mt-3 text-slate-200 whitespace-pre-wrap">{summary.shortSummary}</p>
          </div>
          <div className="rounded-3xl bg-slate-900 p-5">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Detailed summary</p>
            <p className="mt-3 text-slate-200 whitespace-pre-wrap">{summary.detailedSummary}</p>
          </div>
          <div className="rounded-3xl bg-slate-900 p-5">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Bullet summary</p>
            <p className="mt-3 text-slate-200 whitespace-pre-wrap">{summary.bulletSummary}</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SummaryCard;
