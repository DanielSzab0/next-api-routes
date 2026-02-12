import { cacheTag, refresh, updateTag } from "next/cache";

async function getUserList() {
  "use cache";

  cacheTag("users");

  const res = await fetch("http://localhost:3000/api/users", {
    // next: {
    //   revalidate: 10,
    // },
  });

  return res.json();
}

async function getAnimalList() {
  "use cache";

  cacheTag("animals");

  const res = await fetch("http://localhost:3000/api/animals");

  return res.json();
}

async function addUser(formData: FormData) {
  "use server";

  const name = formData.get("name")?.toString().trim();

  await fetch("http://localhost:3000/api/users", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  // revalidatePath("/users");
  // revalidateTag("users", "max");
  updateTag("users");

  // Use refresh for uncached data
  // refresh();
}

export default async function UsersAnimalsPage() {
  const users = await getUserList();
  const animals = await getAnimalList();

  return (
    <div>
      <form action={addUser} className="flex flex-wrap gap-2 mt-2">
        <input
          type="text"
          name="name"
          placeholder="New user name"
          className="border rounded px-2 py-1 text-sm flex-1 min-w-[200px]"
        />
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 test-sm font-medium text-white hover:bg-blue-700"
        >
          Add User
        </button>
      </form>

      <h1 className="text-xl font-bold mb-4 mt-8">User List</h1>
      <ul className="space-y-2">
        {users.map((user: any, key: number) => (
          <li key={key} className="border p-2 rounded">
            {user.name}
          </li>
        ))}
      </ul>

      <h1 className="text-xl font-bold mb-4 mt-8">Animal List</h1>
      <ul className="space-y-2">
        {animals.map((animal: any, key: number) => (
          <li key={key} className="border p-2 rounded text-emerald-300">
            {animal.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
