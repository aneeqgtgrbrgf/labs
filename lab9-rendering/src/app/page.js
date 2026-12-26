import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <h1>Next.js Rendering Methods</h1>

      <p className="subtitle">
        Lab 09 - Exploring SSR, SSG and CSR
      </p>

      <div className="cards">

        <div className="card">
          <h2>SSR</h2>
          <p>Server-Side Rendering</p>
          <p>Content is generated on the server for each request.</p>
          <Link href="/ssr">Explore SSR →</Link>
        </div>

        <div className="card">
          <h2>SSG</h2>
          <p>Static Site Generation</p>
          <p>Content is generated during the build process.</p>
          <Link href="/ssg">Explore SSG →</Link>
        </div>

        <div className="card">
          <h2>CSR</h2>
          <p>Client-Side Rendering</p>
          <p>Content is generated in the browser using JavaScript.</p>
          <Link href="/csr">Explore CSR →</Link>
        </div>

      </div>
    </main>
  );
}
