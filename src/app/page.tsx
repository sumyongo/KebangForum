import Link from "next/link";
import { Suspense } from "react";
import { categories, threads } from "@/lib/data";

type Search = Promise<{ topic?: string }>;

export default function Home({ searchParams }: { searchParams: Search }) {
  return (
    <>
      <h1 className="font-display text-5xl font-bold leading-tight sm:text-7xl">
        Sit down.<br />Let’s talk.
      </h1>
      <p className="mt-4 max-w-xl text-lg">
        Our Kébang, online: a place to ask, share and discuss Mising life together.
      </p>
      <Suspense fallback={<p className="mt-12">Loading discussions…</p>}>
        <Discussions searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Discussions({ searchParams }: { searchParams: Search }) {
  const { topic } = await searchParams;
  const list = topic ? threads.filter((t) => t.category === topic) : threads;
  const topics = [{ slug: "", name: "All discussions" }, ...categories];

  return (
    <div className="mt-12 grid gap-8 md:grid-cols-[220px_1fr]">
      <nav aria-label="Topics" className="flex flex-wrap gap-2 md:flex-col">
        {topics.map((c) => {
          const active = (topic ?? "") === c.slug;
          return (
            <Link key={c.slug} href={c.slug ? `/?topic=${c.slug}` : "/"}
              className={`border-l-4 px-3 py-2 transition ${active ? "border-brand bg-brand/10 font-semibold" : "border-transparent hover:border-sun"}`}>
              {c.name}
            </Link>
          );
        })}
      </nav>

      <ul className="border-t-2 border-ink">
        {list.length === 0 && <li className="py-8">No discussions here yet.</li>}
        {list.map((t) => (
          <li key={t.id} className="border-b border-ink/20">
            <Link href={`/thread/${t.id}`} className="group block py-5 transition-all hover:pl-3">
              <h2 className="font-display text-2xl group-hover:text-brand">{t.title}</h2>
              <p className="mt-1 opacity-80">{t.body}</p>
              <p className="mt-2 text-sm opacity-60">
                {t.author}, {t.likes} likes, {t.replies.length} replies
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
