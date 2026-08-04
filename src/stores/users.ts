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
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

const apiUrl = import.meta.env.PUBLIC_USERS_API_URL ?? "https://jsonplaceholder.typicode.com/users";

// A cached, deduplicated fetcher store. Replace the URL with your own team API endpoint.
export const $users = createFetcherStore<User[]>([apiUrl]);
