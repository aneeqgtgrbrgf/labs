import Link from "next/link";
export const dynamic = "force-dynamic";

export default function SSRPage() {
  const currentTime = new Date().toLocaleString();

  return (
    <main className="container">
      <div className="card">
        <h1>Server-Side Rendering (SSR)</h1>

        <p>
          This page is rendered on the server for every request.
        </p>

        <h3>Server Rendering Time:</h3>

        <p className="result">{currentTime}</p>

        <p>
          Each new request generates fresh server-rendered content.
        </p>
        <Link href="/">← Back to Home</Link>
      </div>
    </main>
  );
}
