import type { User } from "@/stores/users";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

interface UserDetailsProps {
  user: User;
}

function UserDetails({ user }: UserDetailsProps) {
  return (
    <Card className="h-full overflow-hidden bg-white shadow-2xl shadow-slate-200/50">
      <div className="space-y-6">
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-inner shadow-slate-200/40">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-100 text-2xl font-bold text-amber-950 shadow-inner shadow-amber-100/70">
                {user.name
                  .split(" ")
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div>
                <p className="text-2xl font-semibold text-slate-950">{user.name}</p>
                <p className="text-sm text-slate-500">@{user.username}</p>
              </div>
            </div>
            <Badge variant="muted">{user.company.name}</Badge>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">{user.company.catchPhrase}</p>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
          <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-inner shadow-slate-200/40">
            <div className="grid gap-3">
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-600">Phone</p>
                <p className="mt-2 text-sm text-slate-600">{user.phone}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Email</p>
                <p className="mt-2 text-sm text-slate-700">{user.email}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Website</p>
                <p className="mt-2 text-sm text-slate-700">{user.website}</p>
              </div>
            </div>
          </div>
          <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-inner shadow-slate-200/40">
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Office</p>
              <p className="mt-2 text-sm text-slate-700">
                {user.address.suite}, {user.address.street}
              </p>
              <p className="text-sm text-slate-700">
                {user.address.city} · {user.address.zipcode}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">How they work</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{user.company.bs}</p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-slate-600">Open their website to learn more about their work and company.</p>
            </div>
            <Button
              as="a"
              variant="primary"
              href={`https://${user.website}`}
              target="_blank"
              rel="noreferrer"
            >
              Visit website
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default UserDetails;
