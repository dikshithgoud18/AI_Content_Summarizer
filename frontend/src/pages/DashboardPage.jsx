import { useEffect, useState } from 'react';
import { fetchSummaries, submitSummary, fetchAnalytics, deleteSummary, updateSummary } from '../services/api.js';
import AnalyticsPanel from '../components/AnalyticsPanel.jsx';
import FileUploader from '../components/FileUploader.jsx';
import HistoryList from '../components/HistoryList.jsx';
import SummaryCard from '../components/SummaryCard.jsx';

const DashboardPage = ({ user }) => {
  const [title, setTitle] = useState('');
  const [mode, setMode] = useState('short');
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [file, setFile] = useState(null);
  const [summaries, setSummaries] = useState([]);
  const [selected, setSelected] = useState(null);
  const [analytics, setAnalytics] = useState({ total: 0, breakdown: [], recent: [] });
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const loadDashboard = async (query = '') => {
    const data = await fetchSummaries(query);
    setSummaries(data.summaries);
    if (data.summaries.length && !selected) {
      setSelected(data.summaries[0]);
    }
  };

  const loadAnalytics = async () => {
    const data = await fetchAnalytics();
    setAnalytics(data);
  };

  useEffect(() => {
    loadDashboard();
    loadAnalytics();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setMessage('Please provide a title for your summary.');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('mode', mode);
      if (file) formData.append('file', file);
      if (url) formData.append('sourceUrl', url);
      if (!file && !url) formData.append('text', text);

      await submitSummary(formData);
      setTitle('');
      setText('');
      setUrl('');
      setFile(null);
      await loadDashboard();
      await loadAnalytics();
      setMessage('Summary created successfully.');
    } catch (err) {
      const apiErrors = err.response?.data?.errors;
      if (apiErrors && Array.isArray(apiErrors)) {
        setMessage(apiErrors.map((e) => e.msg).join(', '));
      } else {
        setMessage(err.response?.data?.message || 'Unable to create summary.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (event) => {
    const value = event.target.value;
    setSearch(value);
    loadDashboard(value);
  };

  const handleDelete = async (id) => {
    await deleteSummary(id);
    setSelected((prev) => (prev?._id === id ? null : prev));
    await loadDashboard(search);
    await loadAnalytics();
  };

  const handleUpdate = async (id, titleText) => {
    await updateSummary(id, { title: titleText });
    setSelected((prev) => (prev?._id === id ? { ...prev, title: titleText } : prev));
    await loadDashboard(search);
    await loadAnalytics();
  };

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-soft">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-white">Hello, {user?.name}</h1>
            <p className="mt-2 max-w-2xl text-slate-400">
              Upload files, paste URLs, or add text to generate short, detailed, or bullet summaries.
            </p>
          </div>
          <div className="rounded-3xl bg-slate-950/70 px-6 py-4 text-slate-200 shadow-soft">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Active Summaries</p>
            <p className="mt-2 text-3xl font-semibold text-white">{analytics.total}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-soft">
            <label className="block">
              <span className="text-sm text-slate-300">Summary title</span>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100"
                placeholder="e.g. Quarterly roadmap brief"
              />
            </label>

            <FileUploader
              text={text}
              url={url}
              file={file}
              setText={setText}
              setUrl={setUrl}
              setFile={setFile}
            />

            <div className="grid gap-3 md:grid-cols-3">
              {['short', 'detailed', 'bullet'].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setMode(option)}
                  className={`rounded-3xl border px-4 py-3 text-sm font-semibold transition ${
                    mode === option
                      ? 'border-cyan-400 bg-cyan-500/15 text-cyan-200'
                      : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-3xl bg-cyan-500 px-5 py-4 font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              {loading ? 'Generating summary...' : 'Summarize now'}
            </button>
            {message && <div className="rounded-3xl bg-slate-900 p-4 text-sm text-slate-300">{message}</div>}
          </div>

          <AnalyticsPanel analytics={analytics} />
        </form>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.7fr_0.3fr]">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">History</h2>
              <p className="text-slate-400">Search, preview, edit, and delete your saved summaries.</p>
            </div>
            <input
              type="search"
              value={search}
              onChange={handleSearch}
              placeholder="Search history"
              className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 sm:w-80"
            />
          </div>

          <HistoryList
            summaries={summaries}
            selectedId={selected?._id}
            onSelect={(item) => setSelected(item)}
            onDelete={handleDelete}
          />
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
          {selected ? (
            <SummaryCard key={selected._id} summary={selected} onUpdate={handleUpdate} />
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-700 p-8 text-center text-slate-400">
              Select a saved summary to view details.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
