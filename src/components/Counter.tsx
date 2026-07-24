import { useStore } from "@nanostores/react";
import { $count, increment, reset } from "@/stores/counter";

interface Props {
  label: string;
}

export default function Counter({ label }: Props) {
  const count = useStore($count);

  return (
    <div className="rounded-lg border border-gray-200 p-4">
      <p className="mb-3 text-sm text-gray-500">{label}</p>
      <p className="mb-3 text-3xl font-bold tabular-nums">{count}</p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={increment}
          className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-700"
        >
          Increment
        </button>
        <button
          type="button"
          onClick={reset}
          className="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium hover:bg-gray-50"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
