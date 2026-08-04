import type { ReactNode } from "react";

interface RadioCardProps {
  label: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
  name: string;
  value: string;
}

export default function RadioCard({ label, description, selected, onSelect, name, value }: RadioCardProps) {
  return (
    <button
      type="button"
      className={`group flex w-full flex-col gap-3 rounded-3xl border p-5 text-left transition ${
        selected ? "border-amber-400 bg-amber-50 shadow-sm" : "border-slate-200 bg-white hover:border-amber-300 hover:bg-amber-50"
      }`}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <span className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-800">{label}</span>
      <span className="text-base font-semibold text-slate-950">{description}</span>
      <input type="radio" name={name} value={value} className="sr-only" checked={selected} readOnly />
    </button>
  );
}
