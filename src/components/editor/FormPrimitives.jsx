import { ArrowDown, ArrowUp, Plus, Trash2, X } from 'lucide-react';

export function FormInput({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false,
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
        {label}
        {required && <span className="ml-0.5 text-rose-500">*</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:ring-sky-400/20"
      />
    </label>
  );
}

export function ReorderCard({
  title,
  index,
  total,
  onMoveUp,
  onMoveDown,
  onRemove,
  children,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
        <span className="truncate text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          {title}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onMoveUp}
            disabled={index === 0}
            className="rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            title="Move up"
            aria-label="Move item up"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onMoveDown}
            disabled={index === total - 1}
            className="rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            title="Move down"
            aria-label="Move item down"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="rounded-md p-1 text-rose-500 transition-colors hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/60 dark:hover:text-rose-300"
            title="Remove item"
            aria-label="Remove item"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}

export function BulletListEditor({ label, bullets, onChange, placeholder }) {
  const safeBullets = bullets && bullets.length > 0 ? bullets : [''];

  const handleUpdate = (idx, value) => {
    const next = [...safeBullets];
    next[idx] = value;
    onChange(next);
  };

  const handleAdd = () => {
    onChange([...safeBullets, '']);
  };

  const handleRemove = (idx) => {
    if (safeBullets.length === 1) {
      onChange(['']);
      return;
    }
    onChange(safeBullets.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
          {label}
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-sky-400 dark:hover:bg-slate-800"
        >
          <Plus className="h-3 w-3" />
          <span>Add Bullet</span>
        </button>
      </div>
      <div className="space-y-2">
        {safeBullets.map((bullet, idx) => (
          <div key={idx} className="flex items-start gap-2">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
            <textarea
              rows={2}
              value={bullet}
              onChange={(e) => handleUpdate(idx, e.target.value)}
              placeholder={placeholder}
              className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:ring-sky-400/20"
            />
            <button
              type="button"
              onClick={() => handleRemove(idx)}
              className="mt-1.5 rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-800 dark:hover:text-rose-400"
              aria-label="Remove bullet"
              title="Remove bullet"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
