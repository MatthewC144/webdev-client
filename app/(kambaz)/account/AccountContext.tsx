"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import usersJson from "../database/users.json";

export type User = (typeof usersJson)[number];
export type SessionUser = Omit<User, "password"> & { dob?: string };

export const emptyUser: User = {
  _id: "0",
  username: "new_user",
  password: "",
  firstName: "New",
  lastName: "User",
  email: "",
  role: "STUDENT",
  loginId: "",
  section: "S101",
  lastActivity: "",
  totalActivity: "",
};

type AccountContextValue = {
  currentUser: SessionUser | null;
  setCurrentUser: (user: SessionUser | null) => void;
  users: User[];
  createUser: (user: User) => User;
  updateUser: (user: User) => void;
  deleteUser: (userId: string) => void;
};

const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<SessionUser | null>(null);
  const [users, setUsers] = useState<User[]>(usersJson);

  const createUser = (user: User) => {
    const newUser = { ...user, _id: crypto.randomUUID() };
    setUsers([...users, newUser]);
    return newUser;
  };

  const updateUser = (user: User) => {
    setUsers(users.map((u) => (u._id === user._id ? user : u)));
  };

  const deleteUser = (userId: string) => {
    setUsers(users.filter((user) => user._id !== userId));
  };

  return (
    <AccountContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users,
        createUser,
        updateUser,
        deleteUser,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useAccountContext() {
  const value = useContext(AccountContext);
  if (!value) {
    throw new Error("useAccountContext must be used inside AccountProvider");
  }
  return value;
}
