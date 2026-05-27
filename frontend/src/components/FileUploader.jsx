const FileUploader = ({ text, url, file, setText, setUrl, setFile }) => {
  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm text-slate-300">Paste text</span>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          placeholder="Write text directly for summarization"
          className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100"
        />
      </label>

      <div className="grid gap-4 lg:grid-cols-2">
        <label className="block">
          <span className="text-sm text-slate-300">Website URL</span>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            type="url"
            placeholder="https://example.com/article"
            className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100"
          />
        </label>
        <label className="block">
          <span className="text-sm text-slate-300">Upload file</span>
          <input
            type="file"
            accept=".pdf,.docx,.txt,image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 file:cursor-pointer file:rounded-2xl file:border-0 file:bg-cyan-500 file:px-4 file:py-2 file:text-slate-950"
          />
          {file && <p className="mt-2 text-sm text-slate-400">Selected file: {file.name}</p>}
        </label>
      </div>
    </div>
  );
};

export default FileUploader;
