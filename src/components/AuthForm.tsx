"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const signup = mode === "signup";
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const supabase = createClient();
    const { data, error } = signup
      ? await supabase.auth.signUp({ email, password, options: { data: { name: String(form.get("name")) } } })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setMessage(error.message);
    if (!data.session) return setMessage("Check your email to confirm your account, then log in.");
    router.push("/");
  }

  const field = "mt-1 w-full border-2 border-ink bg-white p-3";

  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-4">
      <h1 className="font-display text-4xl font-bold">{signup ? "Join the Kébang" : "Welcome back"}</h1>
      {signup && <label className="block">Name<input name="name" required className={field} /></label>}
      <label className="block">Email<input name="email" type="email" required className={field} /></label>
      <label className="block">Password<input name="password" type="password" minLength={8} required className={field} /></label>
      {message && <p role="alert" className="text-brand">{message}</p>}
      <button disabled={busy} className="w-full bg-brand py-3 font-semibold text-white hover:bg-ink disabled:opacity-50">
        {busy ? "Please wait…" : signup ? "Sign up" : "Log in"}
      </button>
      <Link href={signup ? "/login" : "/signup"} className="block text-center underline">
        {signup ? "Already a member? Log in" : "New here? Sign up"}
      </Link>
    </form>
  );
}
