"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

type User = {
  _id: string;
  firstName: string;
  lastName: string;
  username: string;
  role: string;
  email?: string;
};

export default function Lab6Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<User | null>(null);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");

  const loadUsers = async () => {
    setUsers((await client.findAllUsers()) as User[]);
  };

  useEffect(() => {
    void client.findAllUsers().then((next) => setUsers(next as User[]));
  }, []);

  const filterByRole = async (next: string) => {
    setRole(next);
    setUsers(
      next
        ? ((await client.findUsersByRole(next)) as User[])
        : ((await client.findAllUsers()) as User[]),
    );
  };

  const filterByName = async (next: string) => {
    setSearch(next);
    setUsers(
      next
        ? ((await client.findUsersByPartialName(next)) as User[])
        : ((await client.findAllUsers()) as User[]),
    );
  };

  const saveUser = async () => {
    if (!selected) return;
    const [firstName, ...rest] = name.split(" ");
    const updated = {
      ...selected,
      firstName,
      lastName: rest.join(" ") || selected.lastName,
    };
    await client.updateUser(updated);
    setSelected(updated);
    setEditing(false);
    await loadUsers();
  };

  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      <div className="mb-2 flex flex-wrap gap-2">
        <button
          type="button"
          id="wd-add-people"
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
          onClick={async () => {
            await client.createUser({
              firstName: "New",
              lastName: `User ${users.length + 1}`,
              username: `newuser${Date.now()}`,
              password: "password123",
              email: `email${users.length + 1}@neu.edu`,
              section: "S101",
              role: "STUDENT",
            });
            await loadUsers();
          }}
        >
          + Users
        </button>
        <input
          className="wd-filter-by-name rounded border border-neutral-300 px-2 py-1"
          placeholder="Search people"
          value={search}
          onChange={(event) => void filterByName(event.target.value)}
        />
        <select
          className="wd-select-role rounded border border-neutral-300 px-2 py-1"
          value={role}
          onChange={(event) => void filterByRole(event.target.value)}
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-300">
              <th className="p-2">Name</th>
              <th className="p-2">Role</th>
              <th className="p-2">Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="odd:bg-neutral-50">
                <td className="wd-full-name p-2">
                  <button
                    type="button"
                    className="text-blue-700 underline"
                    onClick={async () => {
                      const next = (await client.findUserById(
                        user._id,
                      )) as User;
                      setSelected(next);
                      setName(`${next.firstName} ${next.lastName}`);
                      setEditing(false);
                    }}
                  >
                    <span className="wd-first-name">{user.firstName}</span>{" "}
                    <span className="wd-last-name">{user.lastName}</span>
                  </button>
                </td>
                <td className="wd-role p-2">{user.role}</td>
                <td className="p-2">{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && (
        <div className="wd-people-details mt-3 rounded border border-neutral-300 p-3">
          <div className="wd-name text-lg text-red-700">
            {editing ? (
              <input
                className="wd-edit-name w-full max-w-xs rounded border border-neutral-300 px-2 py-1"
                value={name}
                onChange={(event) => setName(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") void saveUser();
                }}
              />
            ) : (
              `${selected.firstName} ${selected.lastName}`
            )}
          </div>
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              className="wd-edit rounded bg-neutral-200 px-2 py-1 text-sm"
              onClick={() => setEditing(true)}
            >
              Edit
            </button>
            {editing && (
              <button
                type="button"
                className="wd-save rounded bg-blue-600 px-2 py-1 text-sm text-white"
                onClick={() => void saveUser()}
              >
                Save
              </button>
            )}
            <button
              type="button"
              className="wd-delete rounded bg-red-600 px-2 py-1 text-sm text-white"
              onClick={async () => {
                await client.deleteUser(selected._id);
                setSelected(null);
                await loadUsers();
              }}
            >
              Delete
            </button>
          </div>
        </div>
      )}
      <hr />
    </div>
  );
}
