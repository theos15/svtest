import { nanoquery } from "@nanostores/query";

const [createFetcherStore] = nanoquery({
  fetcher: async (...keys: (string | number | boolean)[]) => {
    const res = await fetch(keys.join(""));
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return res.json();
  },
});

export interface User {
  id: number;
  name: string;
  email: string;
}

// A cached, deduplicated fetcher store. Reading it triggers the request;
// multiple subscribers share one result. Swap the URL for your own API.
export const $users = createFetcherStore<User[]>([
  "https://jsonplaceholder.typicode.com/users",
]);
