import { useEffect, useState } from "react";
import { useStore } from "@nanostores/react";
import { $users, type User } from "@/stores/users";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import UserCard from "@/components/UserCard";
import UserDetails from "@/components/UserDetails";

const PAGE_SIZE = 5;

export default function Users() {
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const { data, loading, error } = useStore($users);

  const users = data ?? [];

  const filteredUsers = users.filter((user) => {
    const term = query.toLowerCase();
    return (
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.username.toLowerCase().includes(term) ||
      user.company.name.toLowerCase().includes(term) ||
      user.address.city.toLowerCase().includes(term)
    );
  });

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query]);

  useEffect(() => {
    const updateMobile = () => setIsMobile(window.innerWidth < 1280);
    updateMobile();
    window.addEventListener("resize", updateMobile);
    return () => window.removeEventListener("resize", updateMobile);
  }, []);

  useEffect(() => {
    if (selectedUser && !filteredUsers.some((user) => user.id === selectedUser.id)) {
      setSelectedUser(null);
    }
  }, [filteredUsers, selectedUser]);

  const visibleUsers = filteredUsers.slice(0, visibleCount);
  const hasMore = filteredUsers.length > visibleCount;
  const hasNoData = !loading && !error && data && data.length === 0;

  const handleRefresh = () => {
    if (typeof $users.revalidate === "function") {
      $users.revalidate();
    }
  };

  if (loading) {
    return <LoadingState label="Loading team members…" />;
  }

  if (error) {
    return (
      <ErrorState
        title="Unable to load members"
        description={String(error)}
        action={<Button variant="secondary" onClick={() => window.location.reload()}>Reload</Button>}
      />
    );
  }

  const handleSelectUser = (user: User) => {
    if (isMobile) {
      window.location.href = `/user/${user.id}`;
      return;
    }
    setSelectedUser(user);
  };


  const renderedUserCards = visibleUsers.map((user) => (
    <UserCard
      key={user.id}
      id={`user-card-${user.id}`}
      user={user}
      selected={selectedUser?.id === user.id}
      onSelect={handleSelectUser}
      detailUrl={isMobile ? `/user/${user.id}` : undefined}
    />
  ));

  return (
    <Card
      title="Team directory"
      description="Browse a curated list of people with contact, company, and location details."
    >
      <div className="space-y-6">
        <Input
          id="user-search"
          label="Search team members"
          description="Type a name, username, company, or city to narrow the directory instantly."
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name, username, company, or city"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-600">
            Showing {Math.min(visibleCount, filteredUsers.length)} of {filteredUsers.length} matched member{filteredUsers.length === 1 ? "" : "s"}
          </p>
          <Badge variant="accent">{filteredUsers.length}</Badge>
        </div>

        {hasNoData ? (
          <EmptyState
            title="No team members found"
            description="The endpoint returned no users. Refresh to retry the data fetch."
            action={
              <Button variant="secondary" onClick={handleRefresh}>
                Refresh
              </Button>
            }
          />
        ) : filteredUsers.length === 0 ? (
          <EmptyState
            title="No matches found"
            description="Try broadening your search or clearing the query to browse the full directory."
            action={
              <Button variant="secondary" onClick={() => setQuery("")}>
                Clear search
              </Button>
            }
          />
        ) : (
          <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr] xl:min-h-[calc(100vh-13rem)]">
            <div className="space-y-3">
              <ul role="list" className="space-y-3">
                {renderedUserCards}
              </ul>

              {hasMore ? (
                <div className="flex justify-center">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setVisibleCount((count) => Math.min(count + PAGE_SIZE, filteredUsers.length))}
                  >
                    See more
                  </Button>
                </div>
              ) : null}
            </div>

            <div className="hidden xl:block xl:sticky xl:top-6 xl:self-start">
              {selectedUser ? (
                <UserDetails user={selectedUser} />
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-slate-700">
                  <p className="text-lg font-semibold text-slate-950">Select a profile</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Tap any team member card to preview full details here.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

    </Card>
  );
}
