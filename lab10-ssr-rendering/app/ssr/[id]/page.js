import Link from "next/link";
export const dynamic = "force-dynamic";

async function getPost(id) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    return null;
  }

  return response.json();
}

export default async function SSRPage({ params }) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return (
      <main className="container">
        <h1>Post Not Found</h1>
        <Link href="/">Back to Home</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <div className="post-card">
        <h1>Server-Side Rendering (SSR)</h1>

        <h2>{post.title}</h2>

        <p>Post ID: {post.id}</p>
        <p>{post.body}</p>
        <p>User ID: {post.userId}</p>

        <Link href="/">← Back to Home</Link>
      </div>
    </main>
  );
}
