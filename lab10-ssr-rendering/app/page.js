"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [postId, setPostId] = useState("2");

  return (
    <main className="container">
      <h1>Exploring SSR with Next.js</h1>

      <p>Lab 10 - Dynamic Server-Side Rendering</p>

      <div className="post-card">
        <h2>Fetch a Dynamic Post</h2>

        <input
          type="number"
          min="1"
          max="100"
          value={postId}
          onChange={(e) => setPostId(e.target.value)}
        />

        <Link href={`/ssr/${postId}`} className="button">
          Fetch Post
        </Link>

        <h3>Quick Examples</h3>

        <div className="examples">
          <Link href="/ssr/1">Post 1</Link>
          <Link href="/ssr/2">Post 2</Link>
          <Link href="/ssr/3">Post 3</Link>
          <Link href="/ssr/10">Post 10</Link>
        </div>
      </div>
    </main>
  );
}
