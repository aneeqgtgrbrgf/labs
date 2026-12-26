import Link from "next/link";
export const dynamic = "force-static";

const generatedTime = new Date().toLocaleString();

export default function SSGPage() {
  return (
    <main className="container">
      <div className="card">
        <h1>Static Site Generation (SSG)</h1>

        <p>
          This page is generated during the build process.
        </p>

        <h3>Page Generation Time:</h3>

        <p className="result">{generatedTime}</p>

        <p>
          The generated HTML can be served repeatedly without
          generating the page again for every request.
        </p>

        <Link href="/">← Back to Home</Link>
      </div>
    </main>
  );
}
