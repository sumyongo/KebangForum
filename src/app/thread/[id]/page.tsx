import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ReplyBox from "@/components/ReplyBox";
import { threads } from "@/lib/data";

type Params = Promise<{ id: string }>;

export default function ThreadPage({ params }: { params: Params }) {
  return (
    <article className="max-w-2xl">
      <Link href="/" className="text-brand underline">All discussions</Link>
      <Suspense fallback={<p className="mt-4">Loading discussion…</p>}>
        <Thread params={params} />
      </Suspense>
    </article>
  );
}

async function Thread({ params }: { params: Params }) {
  const { id } = await params;
  const thread = threads.find((t) => t.id === id);
  if (!thread) notFound();

  return (
    <>
      <h1 className="mt-4 font-display text-4xl font-bold">{thread.title}</h1>
      <p className="mt-2 text-sm opacity-60">{thread.author}</p>
      <p className="mt-4 text-lg">{thread.body}</p>
      <ReplyBox key={thread.id} initial={thread.replies} likes={thread.likes} />
    </>
  );
}
