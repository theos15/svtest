import { useStore } from "@nanostores/react";
import { $users } from "@/stores/users";

export default function Users() {
  const { data, loading, error } = useStore($users);

  if (loading) return <p className="text-sm text-gray-500">Loading…</p>;
  if (error) return <p className="text-sm text-red-600">{String(error)}</p>;

  return (
    <ul className="divide-y divide-gray-100 rounded-lg border border-gray-200">
      {data?.map((user) => (
        <li key={user.id} className="px-4 py-2">
          <p className="font-medium">{user.name}</p>
          <p className="text-sm text-gray-500">{user.email}</p>
        </li>
      ))}
    </ul>
  );
}
