"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { errorMessage } from "../../api/http";
import { useAccountContext } from "../AccountContext";
import * as accountClient from "../client";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setCurrentUser } = useAccountContext();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signup = async () => {
    if (!username.trim() || !password) {
      setError("Username and password are required.");
      return;
    }

    setError(null);
    setPending(true);

    try {
      const current = await accountClient.signup({
        username: username.trim(),
        password,
      });
      setCurrentUser(current);
      router.push("/account/profile");
    } catch (requestError: unknown) {
      setError(errorMessage(requestError, "Unable to sign up."));
    } finally {
      setPending(false);
    }
  };

  return (
    <div id="wd-signup-screen">
      <h3>Sign up</h3>
      <input
        id="wd-username"
        placeholder="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        id="wd-password"
        placeholder="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        type="button"
        onClick={() => void signup()}
        disabled={pending}
        id="wd-signup-btn"
      >
        {pending ? "Signing up…" : "Sign up"}
      </button>{" "}
      <Link href="/account/signin" id="wd-signin-link">
        Sign in
      </Link>
      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
    </div>
  );
}
