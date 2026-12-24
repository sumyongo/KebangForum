"use client";
import { useState } from "react";

export default function ReplyBox({ initial, likes }: { initial: string[]; likes: number }) {
  const [replies, setReplies] = useState(initial);
  const [text, setText] = useState("");
  const [liked, setLiked] = useState(false);

  function post() {
    if (!text.trim()) return;
    setReplies([...replies, text.trim()]);
    setText("");
  }

  return (
    <section className="mt-6">
      <button onClick={() => setLiked(!liked)} aria-pressed={liked}
        className={`border-2 border-brand px-4 py-2 transition active:scale-95 ${liked ? "bg-brand text-white" : "text-brand"}`}>
        {liked ? "Liked" : "Like"} ({likes + (liked ? 1 : 0)})
      </button>

      <h2 className="mt-8 font-display text-2xl">Replies ({replies.length})</h2>
      <ul>
        {replies.map((r, i) => (
          <li key={i} className="mt-3 border-l-4 border-sun bg-white p-4">{r}</li>
        ))}
      </ul>

      <label htmlFor="reply" className="mt-6 block">Your reply</label>
      <textarea id="reply" rows={4} value={text} onChange={(e) => setText(e.target.value)}
        className="mt-2 w-full border-2 border-ink bg-white p-3" />
      <button onClick={post} className="mt-2 bg-brand px-5 py-2 font-semibold text-white hover:bg-ink">
        Post reply
      </button>
    </section>
  );
}
