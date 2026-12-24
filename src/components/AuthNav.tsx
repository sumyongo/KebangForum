"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";

export default function AuthNav() {
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    const { data } = createClient().auth.onAuthStateChange((_event, session) => {
      const user = session?.user;
      setName(user ? user.user_metadata.name || user.email || "Member" : null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  if (name)
    return (
      <div className="flex items-center gap-3">
        <span>{name}</span>
        <button onClick={() => createClient().auth.signOut()} className="underline">Log out</button>
      </div>
    );

  return (
    <div className="flex items-center gap-3">
      <Link href="/login" className="underline">Log in</Link>
      <Link href="/signup" className="bg-sun px-3 py-1 font-semibold text-ink">Sign up</Link>
    </div>
  );
}
