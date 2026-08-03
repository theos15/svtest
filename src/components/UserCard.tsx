import type { User } from "@/stores/users";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface UserCardProps {
  id?: string;
  user: User;
  selected?: boolean;
  onSelect: (user: User) => void;
  detailUrl?: string;
}

export default function UserCard({ id, user, selected = false, onSelect, detailUrl }: UserCardProps) {
  const buttonLabel = selected ? "Selected" : detailUrl ? "View profile" : "Select profile";

  return (
    <li
      id={id}
      onClick={!detailUrl ? () => onSelect(user) : undefined}
      className={`group cursor-pointer rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 transition duration-200 ${
        selected
          ? "border-amber-300/40 bg-amber-50 shadow-amber-100/80"
          : "hover:border-slate-300 hover:bg-slate-50"
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-100 text-xl font-semibold text-amber-950 shadow-inner shadow-amber-100/70">
          {user.name
            .split(" ")
            .map((part) => part[0])
            .slice(0, 2)
            .join("")}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-lg font-semibold text-slate-950">{user.name}</p>
          <p className="truncate text-sm text-slate-500">@{user.username}</p>
          <p className="mt-3 line-clamp-2 text-sm text-slate-600">{user.company.catchPhrase}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] items-center">
        <div className="space-y-3 text-sm text-slate-700">
          <div className="flex flex-wrap gap-2">
            <Badge variant="muted">{user.company.name}</Badge>
            <Badge variant="accent">{user.address.city}</Badge>
          </div>
          <div className="grid gap-2 rounded-3xl bg-slate-50 p-4 text-slate-700">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Email</p>
              <p className="mt-1 text-sm text-slate-700">{user.email}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Phone</p>
              <p className="mt-1 text-sm text-slate-700">{user.phone}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          {detailUrl ? (
            <Button
              as="a"
              href={detailUrl}
              variant={selected ? "primary" : "secondary"}
              size="sm"
              className="min-w-[140px] rounded-full px-4 py-3 text-sm font-semibold"
            >
              {buttonLabel}
            </Button>
          ) : (
            <Button
              variant={selected ? "primary" : "secondary"}
              size="sm"
              className="min-w-[140px] rounded-full px-4 py-3 text-sm font-semibold"
              onClick={(event) => {
                event.stopPropagation();
                onSelect(user);
              }}
              aria-pressed={selected}
            >
              {buttonLabel}
            </Button>
          )}
        </div>
      </div>
    </li>
  );
}
